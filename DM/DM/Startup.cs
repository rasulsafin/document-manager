using System;
using System.Diagnostics;
using System.Threading.Tasks;
using System.Collections.Generic;

using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using DM.Domain.Helpers;
using DM.Core.DAL.Interfaces;
using DM.Core.DAL.Repositories;
using DM.Domain.Interfaces;
using DM.Domain.Services;
using DM.Domain.Infrastructure;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.OpenApi.Models;
using Dotmim.Sync;
using Dotmim.Sync.PostgreSql;
using DM.Core.FileManager.Connections.MinIO;
using DM.Core.FileManager;
using DM.Core.FileManager.Abstractions;
using DM.Infrastructure;
using DM.Helpers;

namespace DM
{
    public class Startup
    {
        private readonly IConfiguration _configuration;

        //TODO: Add logger
        public Startup(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public void ConfigureServices(IServiceCollection services)
        {
            services.AddAutoMapper(typeof(MappingProfile));
            services.AddMvc();
            //services.AddSingleton<ILogger>();

            services.AddScoped<IUnitOfWork, EFUnitOfWork>();
            services.AddScoped<IUserService, UserService>();
            services.AddScoped<IItemService, ItemService>();
            services.AddScoped<IProjectService, ProjectService>();

            services.AddScoped<IFileManager, MinIOManager>();
            services.AddScoped(provider => _configuration.GetSection("MinIO").Get<MinIOConfiguration>());
            services.AddScoped<FileService, LocalFileService>();

            services.AddScoped<IRecordService, RecordService>();
            services.AddScoped<ITemplateService, TemplateService>();
            services.AddScoped<IOrganizationService, OrganizationService>();
            services.AddScoped<IPermissionService, PermissionService>();
            services.AddScoped<IRoleService, RoleService>();
            services.AddScoped<ICommentService, CommentService>();
            services.AddScoped<IFieldService, FieldService>();
            services.AddScoped<IListFieldService, FieldService>();
            services.AddScoped<IUserProjectService, UserProjectService>();
            services.AddScoped<IDocumentService, DocumentService>();
            services.AddScoped<IModelService, ModelService>();
            services.AddScoped<CurrentUserService>();

            // Enable legacy timestamp behavior for Npgsql to maintain compatibility with .NET 6
            AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);

            services.AddDbContext<DmContext>(options =>
            {
                options.UseNpgsql(_configuration.GetConnectionString("Db"), builder =>
                {
                    builder.EnableRetryOnFailure(5, TimeSpan.FromSeconds(10), null);
                });
            });

            services.AddControllers();

            services.AddDistributedMemoryCache();

            services.AddSession(options => options.IdleTimeout = TimeSpan.FromMinutes(30));

            services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultSignInScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(JwtBearerDefaults.AuthenticationScheme, options =>
            {
                options.RequireHttpsMetadata = true;
                options.SaveToken = true;
                options.Events = new JwtBearerEvents
                {
                    OnAuthenticationFailed = context =>
                    {
                        Debug.WriteLine("OnAuthenticationFailed: " + context.Exception.Message);
                        return Task.CompletedTask;
                    },
                    OnTokenValidated = context =>
                    {
                        Debug.WriteLine("OnTokenValidated: " + context.SecurityToken);
                        return Task.CompletedTask;
                    }
                };
            });
            services.AddAuthorization();

            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "DM", Version = "v1" });

                // Add jwt bearer token as a header for web api tagged by authorize
                c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
                {
                    Description =
                    "JWT Authorization header using the Bearer scheme. \r\n\r\n " +
                    "Enter 'Bearer' [space] and then your token in the text input below.\r\n\r\nExample: \"Bearer 12345abcdef\"",
                    Name = "Authorization",
                    In = ParameterLocation.Header,
                    Type = SecuritySchemeType.ApiKey,
                    Scheme = "Bearer"
                });
                c.AddSecurityRequirement(new OpenApiSecurityRequirement()
                {
                    {
                        new OpenApiSecurityScheme
                        {
                            Reference = new OpenApiReference
                            {
                                Type = ReferenceType.SecurityScheme,
                                Id = "Bearer"
                            },
                            Scheme = "oauth2",
                            Name = "Bearer",
                            In = ParameterLocation.Header,
                        },
                        new List<string>()
                    }
                });
            });

            ConfigureSyncProvider(_configuration, services);

            //services.AddLocalization(options => options.ResourcesPath = "translations-folder (not exists yet)");

            services.AddControllersWithViews();

            services.AddCors(options =>
            {
                options.AddPolicy("cors", policy =>
                {
                    policy.WithOrigins("http://localhost:3000", "http://dm-dev.bimscanner.com", "http://dm-dev.bimscanner.com:443");
                    policy.WithMethods("GET", "POST", "PUT", "DELETE");
                    policy.AllowAnyHeader();
                    policy.AllowCredentials();
                });
            });

            services.Configure<FormOptions>(o =>
            {
                o.ValueLengthLimit = int.MaxValue;
                o.MultipartBodyLengthLimit = int.MaxValue;
                o.MemoryBufferThreshold = int.MaxValue;
            });
        }

        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            app.UseDeveloperExceptionPage();
            app.UseSwagger();
            app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "DM v1"));
            app.UseHttpsRedirection();
            app.UseCors("cors");
            app.UseRouting();

            app.UseAuthentication();
            app.UseAuthorization();
            app.UseSession();

            app.UseMiddleware<ExceptionHandlingMiddleware>();
            app.UseMiddleware<JwtMiddleware>();

            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllers();
            });
        }

        private void ConfigureSyncProvider(IConfiguration configuration, IServiceCollection services)
        {
            var connectionString = _configuration.GetSection("ConnectionStrings")["Db"];

            var syncEntities = _configuration.GetSection("Dotmim:Tables").Get<List<string>>();

            var tables = new SyncSetup(syncEntities);

            services.AddSyncServer<NpgsqlSyncProvider>(connectionString, tables);
        }
    }
}
