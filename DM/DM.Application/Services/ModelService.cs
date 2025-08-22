using AutoMapper;
using DM.Application.Dtos;
using DM.Core.FileManager.Abstractions;
using DM.Domain.Entities;
using DM.Domain.Interfaces;
using DM.Infrastructure;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;


namespace DM.Domain.Services
{
    public class ModelService : IModelService
    {
        private readonly DmContext _dmContext;
        private readonly IMapper _mapper;
        private readonly FileService _fileService;

        public ModelService(DmContext dmContext, IMapper mapper, FileService fileService)
        {
            _dmContext = dmContext;
            _mapper = mapper;
            _fileService = fileService;
        }

        public async Task<ModelDto> CreateAsync(ModelForCreateDto dto)
        {
            if (dto.ProjectId is default(long))
            {
                throw new ArgumentNullException("You need to specify projectId" + nameof(dto.ProjectId));
            }

            if (dto.FormFile is null)
            {
                throw new ArgumentNullException(nameof(dto.FormFile));
            }

            var name = Path.GetFileNameWithoutExtension(dto.FormFile.FileName);

            var fileName = Guid.NewGuid() + Path.GetExtension(dto.FormFile.FileName);


            var filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);

            try
            {
                await dto.FormFile.CopyToAsync(stream);
            }
            catch (IOException)
            {
                throw;
            }

            var entity = new Model()
            {
                Name = name,
                FileName = fileName,
                ProjectId = dto.ProjectId,
                PreviewLink = dto.PreviewLink
            };

            await _dmContext.AddAsync(entity);

            await _dmContext.SaveChangesAsync();

            var addedModel = await _dmContext.Models
                    .Where(m => m.Name == name)
                    .OrderByDescending(m => m.Id)
                    .FirstOrDefaultAsync();

            if (addedModel is null)
            {
                throw new InvalidOperationException("Cannot add model to a database.");
            }
            return new ModelDto
            {
                Id = addedModel.Id,
                Name = addedModel.Name,
            };
        }

        public async Task DeleteAsync(long id)
        {
            var model = await _dmContext.Models.FindAsync(id);

            if (model is null)
            {
                return;
            }

            if (model.FileName is null)
            {
                _dmContext.Models.Remove(model);
                await _dmContext.SaveChangesAsync();
                return;
            }

            var filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, model.FileName);

            try
            {
                File.Delete(filePath);
            }
            catch (Exception ex)
            {
                throw new IOException($"Error deleting file '{filePath}': {ex.Message}", ex);
            }

            _dmContext.Models.Remove(model);
            await _dmContext.SaveChangesAsync();
        }

        private async Task<RecordForReadDto> ConvertToDto(Record record)
        {
            var recordDtos = new List<RecordForReadDto>();

            var recordDto = _mapper.Map<RecordForReadDto>(record);
            recordDto.ProjectId = record.ProjectId;

            if (recordDto.ModelId is not null)
            {
                recordDto.ModelId = record.ModelId;
            }

            recordDto.Annotations = record.Annotations;
            var fileContents = new List<FileData>();

            if (record.Items is not null)
            {

                foreach (var item in record.Items)
                {
                    using var stream = await _fileService.DownloadFile(item.Name);
                    using var memoryStream = new MemoryStream();
                    await stream.CopyToAsync(memoryStream);

                    var fileData = new FileData();

                    fileData.FileName = item.Name;
                    fileData.Data = memoryStream.ToArray();
                    fileData.Mimetype = GetMimeType(item.Name);

                    fileContents.Add(fileData);
                }

                recordDto.Files = fileContents;
            }


            return recordDto;
        }

        public async Task<IEnumerable<ModelDto>> GetAllAsync()
        {
            var models = await _dmContext.Models
                .Include(model => model.Project)
                .Include(model => model.Records)
                .ToListAsync();

            var modelDtos = new List<ModelDto>();
            foreach (var model in models)
            {
                var modelDto = new ModelDto
                {
                    Id = model.Id,
                    ModelFileData = GetFileData(model.FileName),
                    PreviewLink = model.PreviewLink,
                    Name = model.Name,
                    ProjectId = model.ProjectId,
                    Records = await Task.WhenAll(model.Records.Select(record => ConvertToDto(record)))
                };

                modelDtos.Add(modelDto);
            }

            return modelDtos;
        }

        public async Task<ModelDto> GetByIdAsync(long id)
        {
            var model = await _dmContext.Models
                .Include(m => m.Records)
                .FirstOrDefaultAsync(m => m.Id == id);

            var dto = new ModelDto()
            {
                Id = model.Id,
                Name = model.Name,
                ModelFileData = GetFileData(model.FileName),
                ProjectId = model.ProjectId,
                PreviewLink = model.PreviewLink,
                Records = await Task.WhenAll(model.Records.Select(record => ConvertToDto(record)))
            };

            return dto;
        }

        private ModelFileData GetFileData(string fileName)
        {
            if (string.IsNullOrEmpty(fileName))
            {
                return null;
            }

            var filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, fileName);

            if (!File.Exists(filePath))
            {
                throw new FileNotFoundException($"The file '{filePath}' does not exist.");
            }

            using var memoryStream = new MemoryStream();

            using (var fileStream = new FileStream(filePath, FileMode.Open, FileAccess.Read))
            {
                fileStream.CopyTo(memoryStream);
            }

            var modelFileData = new ModelFileData
            {
                Data = memoryStream.ToArray(),
                MimeType = "application/octet-stream",
                FileName = fileName
            };

            return modelFileData;
        }

        private string GetMimeType(string fileName)
        {
            string mimeType = "application/octet-stream";

            string ext = Path.GetExtension(fileName).ToLower();

            if (!string.IsNullOrEmpty(ext))
            {
                new FileExtensionContentTypeProvider().TryGetContentType(fileName, out mimeType);
            }

            return mimeType;
        }
    }
}