using System;
using System.Collections.Generic;
using System.Threading.Tasks;

using AutoMapper;

using DM.Domain.Interfaces;

using DM.Domain.Entities;
using DM.Core.DAL.Interfaces;
using DM.Core.DAL.Enums;
using DM.Core.FileManager.Abstractions;
using Microsoft.EntityFrameworkCore;
using DM.Core.FileManager.Connections.MinIO;
using System.IO;
using Microsoft.AspNetCore.StaticFiles;
using DM.Application.Dtos;
using DM.Infrastructure;
using System.Linq;
using DM.Application.Dtos.Record;
using System.Linq.Expressions;

namespace DM.Domain.Services
{
    public class RecordService : IRecordService
    {
        private readonly DmContext _dbContext;

        private readonly UserDto _currentUser;
        private IUnitOfWork Context { get; set; }
        private readonly IMapper _mapper;
        private readonly FileService _fileService;

        public RecordService(IUnitOfWork unitOfWork, IMapper mapper, CurrentUserService userService, FileService remoteFileService, DmContext dbContext, MinIOConfiguration minIOConfiguration)
        {
            Context = unitOfWork;
            _mapper = mapper;
            _currentUser = userService.CurrentUser;
            _fileService = remoteFileService;
            _dbContext = dbContext;
        }

        /// <summary>
        /// Get all Records
        /// </summary>
        public async Task<IEnumerable<RecordForReadDto>> GetByProject(long projectId)
        {
            var records = _dbContext.Records
                .Include(record => record.Items)
                .Include(x => x.Fields)
                .Include(x => x.ListFields)
                .ThenInclude(x => x.Lists)
                .Include(x => x.FieldDatas)
                .ThenInclude(x => x.Field)
                .Include(x => x.ListFieldDatas)
                .ThenInclude(x => x.ListField)
                .Where(r => r.ProjectId == projectId);

            var recordDtos = new List<RecordForReadDto>();

            foreach (var record in records)
            {
                var recordDto = _mapper.Map<RecordForReadDto>(record);

                recordDto.ProjectId = record.ProjectId;

                if (recordDto.ModelId is not null)
                {
                    recordDto.ModelId = record.ModelId;
                }

                recordDto.Annotations = record.Annotations;
                var fileContents = new List<FileData>();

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

                if (record.FieldDatas is not null)
                {
                    recordDto.Fields = new List<FieldDto>();

                    foreach (var fieldData in record.FieldDatas)
                    {
                        var fieldDto = new FieldDto();
                        fieldDto.Id = fieldData.FieldId;
                        fieldDto.Data = fieldData.Text;
                        fieldDto.IsMandatory = fieldData.Field.IsMandatory;
                        fieldDto.Name = fieldData.Field.Name;
                        recordDto.Fields.Add(fieldDto);
                    }
                }

                if (record.ListFieldDatas is not null)
                {
                    recordDto.ListFields = new List<ListFieldDto>();

                    foreach (var listFieldData in record.ListFieldDatas)
                    {
                        var listFieldDto = new ListFieldDto();
                        listFieldDto.Id = listFieldData.ListFieldId;
                        listFieldDto.SelectedListId = listFieldData.SelectedId;
                        listFieldDto.IsMandatory = listFieldData.ListField.IsMandatory;
                        listFieldDto.Name = listFieldData.ListField.Name;
                        recordDto.ListFields.Add(listFieldDto);
                    }
                }

                recordDto.Files = fileContents;
                recordDtos.Add(recordDto);
            }

            return recordDtos;
        }

        /// <summary>
        /// Get record by Id
        /// </summary>
        public RecordForReadDto GetById(long recordId)
        {
            if (recordId < 1) return null;

            var record = Context.Records.GetById(recordId);
            var recordDto = _mapper.Map<RecordForReadDto>(record);
            recordDto.Annotations = record.Annotations;
            recordDto.ModelId = record.ModelId;
            recordDto.ProjectId = record.ProjectId;
            recordDto.ModelId = record.ModelId;

            return recordDto;
        }

        /// <summary>
        /// Create new Record
        /// </summary>
        public async Task<long> Create(RecordForCreateDto recordForCreateDto)
        {
            // Todo: Add automacity to file uploads and database manipulations
            var executionStrategy = _dbContext.Database.CreateExecutionStrategy();

            return await executionStrategy.ExecuteAsync(async () => await CreateRecord(recordForCreateDto));
        }

        /// <summary>
        /// Update only the columns of an existing Record
        /// </summary>
        public async Task<bool> Update(RecordForUpdateDto recordDto)
        {
            var executionStrategy = _dbContext.Database.CreateExecutionStrategy();

            return await executionStrategy.ExecuteAsync(async () => await UpdateRecord(recordDto));
        }

        /// <summary>
        /// Delete an existing Record along with fields and lists
        /// </summary>
        public async Task<bool> Delete(long recordId)
        {
            var result = Context.Records.Delete(recordId);
            await Context.SaveAsync();

            return result;
        }

        public async Task<bool> GetAccess(long roleId, ActionEnum action)
        {
            return true;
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

        private async Task<bool> UpdateRecord(RecordForUpdateDto UpdateRecordDto)
        {
            var record = await _dbContext.Records
                .FirstOrDefaultAsync(x => x.Id == UpdateRecordDto.Id);

            record.Name = UpdateRecordDto.Name;
            record.Description = UpdateRecordDto.Description;
            record.Priority = UpdateRecordDto.Priority;
            record.Status = UpdateRecordDto.Status;
            record.Executor = UpdateRecordDto.Executor;

            foreach (var listFieldJson in UpdateRecordDto.ListFieldsJson)
            {
                var foundListFieldData = await _dbContext.ListFieldDatas
                    .FirstOrDefaultAsync(x => x.ListFieldId == listFieldJson.Id);

                foundListFieldData.SelectedId = listFieldJson.SelectedListId;

                _dbContext.Update(foundListFieldData);
            }

            foreach (var fieldJson in UpdateRecordDto.FieldsJson)
            {
                var foundField = await _dbContext.FieldDatas
                    .FirstOrDefaultAsync(x => x.FieldId == fieldJson.Id);

                foundField.Text = fieldJson.Data;

                _dbContext.Update(foundField);
            }

            try
            {
                await _dbContext.SaveChangesAsync();
            }
            catch (Exception ex)
            {
                throw;
            }

            _dbContext.Records.Update(record);

            if (UpdateRecordDto.Files == null)
            {
                var itemsToDelete = _dbContext.Records
                .Include(r => r.Items)
                .FirstOrDefaultAsync(r => r.Id == UpdateRecordDto.Id)
                .Result
                .Items;

                _dbContext.Items.RemoveRange(itemsToDelete);
                try
                {
                    await _dbContext.SaveChangesAsync();
                }
                catch (Exception ex)
                {
                    throw;
                }
                return true;
            }

            using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                var itemsToDelete = _dbContext.Records
                .Include(r => r.Items)
                .FirstOrDefaultAsync(r => r.Id == UpdateRecordDto.Id)
                .Result
                .Items;

                _dbContext.Items.RemoveRange(itemsToDelete);

                await _dbContext.SaveChangesAsync();

                foreach (var file in UpdateRecordDto.Files)
                {
                    var item = new Item()
                    {
                        Name = file.FileName,
                        RelativePath = "Media\\" + file.FileName,
                        ProjectId = record.ProjectId
                    };

                    await _dbContext.Items.AddAsync(item);

                    await _dbContext.SaveChangesAsync();

                    var recordItem = new RecordItem();

                    recordItem.RecordId = record.Id;

                    recordItem.ItemId = item.Id;

                    await _dbContext.RecordItems.AddAsync(recordItem);
                    await _dbContext.SaveChangesAsync();

                    await _fileService.UploadFile(file);
                }

                await _dbContext.SaveChangesAsync();

                await UpdateFieldsData(UpdateRecordDto, record.Id);

                await transaction.CommitAsync();
                return true;
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                throw new Exception(ex.Message, ex);
            }
        }

        private async Task<long> CreateRecord(RecordForCreateDto recordForCreateDto)
        {
            var record = _mapper.Map<Record>(recordForCreateDto);
            record.ModelId = recordForCreateDto.ModelId;
            record.ProjectId = recordForCreateDto.ProjectId;
            record.Annotations = recordForCreateDto.Annotations;

            await _dbContext.Records.AddAsync(record);

            if (recordForCreateDto.Files == null)
            {
                await _dbContext.SaveChangesAsync();

                await SaveFieldsData(recordForCreateDto, record.Id);
                return record.Id;
            }

            using var transaction = _dbContext.Database.BeginTransaction();
            try
            {
                foreach (var file in recordForCreateDto.Files)
                {
                    var item = new Item()
                    {
                        Name = file.FileName,
                        RelativePath = "Media\\" + file.FileName
                    };

                    item.ProjectId = recordForCreateDto.ProjectId;

                    await _dbContext.Items.AddAsync(item);

                    await _dbContext.SaveChangesAsync();

                    var recordItem = new RecordItem();

                    recordItem.RecordId = record.Id;

                    recordItem.ItemId = item.Id;
                    await _dbContext.RecordItems.AddAsync(recordItem);
                    await _dbContext.SaveChangesAsync();

                    await _fileService.UploadFile(file);
                }

                await _dbContext.SaveChangesAsync();

                await SaveFieldsData(recordForCreateDto, record.Id);

                await transaction.CommitAsync();
                return record.Id;
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                throw new Exception(ex.Message);
            }
        }

        private async Task UpdateFieldsData(RecordForUpdateDto dto, long recordId)
        {
            if (dto.FieldsJson is not null)
            {
                foreach (var field in dto.FieldsJson)
                {
                    var fieldData = new FieldData()
                    {
                        FieldId = field.Id,
                        Text = field.Data,
                        RecordId = recordId,
                    };

                    await _dbContext.FieldDatas.AddAsync(fieldData);
                }
            }

            if (dto.ListFieldsJson is not null)
            {
                foreach (var listField in dto.ListFieldsJson)
                {
                    var listFieldData = new ListFieldData()
                    {
                        ListFieldId = listField.Id,
                        SelectedId = listField.SelectedListId,
                        RecordId = recordId
                    };

                    await _dbContext.ListFieldDatas.AddAsync(listFieldData);
                }
            }

            await _dbContext.SaveChangesAsync();
        }

        private async Task SaveFieldsData(RecordForCreateDto dto, long recordId)
        {
            if (dto.FieldsJson is not null)
            {
                foreach (var field in dto.FieldsJson)
                {
                    var fieldData = new FieldData()
                    {
                        FieldId = field.Id,
                        Text = field.Data,
                        RecordId = recordId,
                    };

                    await _dbContext.FieldDatas.AddAsync(fieldData);
                }
            }

            if (dto.ListFieldsJson is not null)
            {
                foreach (var listField in dto.ListFieldsJson)
                {
                    var listFieldData = new ListFieldData()
                    {
                        ListFieldId = listField.Id,
                        SelectedId = listField.SelectedListId,
                        RecordId = recordId
                    };

                    await _dbContext.ListFieldDatas.AddAsync(listFieldData);
                }
            }

            await _dbContext.SaveChangesAsync();
        }

        public void Dispose()
        {
            Context.Dispose();
        }
    }
}
