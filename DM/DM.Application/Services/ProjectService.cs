using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using AutoMapper;
using DM.Domain.Interfaces;

using DM.Domain.Entities;
using DM.Core.DAL.Interfaces;
using DM.Core.DAL.Enums;
using DM.Infrastructure;
using DM.Application.Dtos;
using Microsoft.EntityFrameworkCore;

namespace DM.Domain.Services
{
    public class ProjectService : IProjectService
    {

        private readonly UserDto _currentUser;
        private readonly DmContext _dbContext;

        private IUnitOfWork Context { get; set; }
        private readonly IMapper _mapper;

        public ProjectService(IUnitOfWork unitOfWork, IMapper mapper, CurrentUserService userService, DmContext dbContext)
        {
            Context = unitOfWork;
            _mapper = mapper;
            _currentUser = userService.CurrentUser;
            _dbContext = dbContext;
        }

        public async Task<IEnumerable<ProjectForReadDto>> GetAll()
        {
            var projects = _dbContext.Projects
                .Include(p => p.UserProjects)
                .ThenInclude(up => up.User)
                .Where(p => !p.IsInArchive);

            return _mapper.Map<IEnumerable<ProjectForReadDto>>(projects);
        }

        public async Task<IEnumerable<ProjectForReadDto>> GetArchivedProjects()
        {
            var archivedProjects = _dbContext.Projects.Where(p => p.IsInArchive);
            return _mapper.Map<IEnumerable<ProjectForReadDto>>(archivedProjects);
        }

        public ProjectForReadDto GetById(long? projectId)
        {
            if (projectId < 1) return null;

            var project = Context.Projects.GetById(projectId);
            return _mapper.Map<ProjectForReadDto>(project);
        }

        public async Task<long> Create(ProjectForReadDto projectForReadDto)
        {
            var project = _mapper.Map<Project>(new ProjectForReadDto
            {
                Title = projectForReadDto.Title,
                OrganizationId = projectForReadDto.OrganizationId,
                Items = projectForReadDto.Items,
                Users = projectForReadDto.Users,
            });

            var result = await Context.Projects.CreateProjectWithUsers(project);
            await Context.SaveAsync();

            if (projectForReadDto.UserIds != null && projectForReadDto.UserIds.Any())
            {
                foreach (var userId in projectForReadDto.UserIds)
                {
                    var userProject = _mapper.Map<UserProject>(new UserProjectDto
                    {
                        UserId = userId,
                        ProjectId = result.Entity.Id
                    });

                    await Context.UserProjects.Create(userProject);
                    await Context.SaveAsync();
                }
            }

            return project.Id;
        }

        public async Task<bool> Update(ProjectForUpdateDto projectForUpdateDto)
        {
            var project = Context.Projects.GetById(projectForUpdateDto.Id);

            if (project == null) return false;

            project.Title = projectForUpdateDto.Title;
            project.IsInArchive = projectForUpdateDto.IsInArchive;
            project.UpdatedAt = DateTime.UtcNow;

            Context.Projects.Update(project);
            await Context.SaveAsync();

            return true;
        }

        public async Task<bool> Archive(long? projectId)
        {
            var result = Context.Projects.Archive(projectId);
            await Context.SaveAsync();

            return result;
        }

        public async Task<bool> GetAccess(long roleId, ActionEnum action)
        {
            try
            {
                return true;
            }
            catch (Exception)
            {

                throw;
            }
        }

        public async Task<bool> RestoreProject(long? projectId)
        {
            var project = Context.Projects.GetById(projectId);

            if (project == null)
            {
                return false;
            }

            if (!project.IsInArchive)
            {
                return false;
            }

            project.IsInArchive = false;

            Context.Projects.Update(project);
            await Context.SaveAsync();

            return true;
        }


        public void Dispose()
        {
            Context.Dispose();
        }
    }
}
