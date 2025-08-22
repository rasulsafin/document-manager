using System.Threading.Tasks;

using Microsoft.AspNetCore.Mvc;

using DM.Domain.Interfaces;
using DM.Domain.Services;
using DM.Domain.Infrastructure.Exceptions;

using static DM.Validators.ServiceResponsesValidator;
using DM.Core.DAL.Enums;
using DM.Application.Dtos;
using System.Collections.Generic;
using DM.Application.Dtos.Record;
using Newtonsoft.Json;

namespace DM.Controllers
{
    [ApiController]
    /*    [Authorize]*/
    [Route("api/record")]
    public class RecordController : ControllerBase
    {
        private readonly UserDto _currentUser;
        private readonly IRecordService _recordService;

        public RecordController(CurrentUserService currentUserService, IRecordService recordService)
        {
            _currentUser = currentUserService.CurrentUser;
            _recordService = recordService;
        }

        /// <summary>
        /// Get record by their id.
        /// </summary>
        /// <param name="recordId"></param>
        /// <returns>Record Id.</returns>
        /// <response code="200">Record found.</response>
        /// <response code="400">Invalid id.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="404">Could not find record.</response>
        /// <response code="500">Something went wrong while fetching the record.</response>
        [HttpGet("{recordId}")]
        public async Task<IActionResult> GetById(long recordId)
        {
            try
            {
                var record = _recordService.GetById(recordId);

                if (record == null) return NotFound();

                return Ok(record);
            }
            catch (ANotFoundException ex)
            {
                return CreateProblemResult(this, 404, ex.Message);
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }

        /// <summary>
        /// Create new record.
        /// </summary>
        /// <param name="recordDto"></param>
        /// <returns>Id of created record.</returns>        
        /// <response code="200">Record created.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="500">Something went wrong while creating new record.</response>
        [HttpPost]
        public async Task<IActionResult> Create([FromForm] RecordForCreateDto recordDto)
        {
            try
            {
                var fieldsJson = ModelState["Fields"]?.AttemptedValue;
                var listFieldsJson = ModelState["ListFields"]?.AttemptedValue;
                
                List<FieldDto> fields = null;

                if (fieldsJson is not null)
                {
                    fields = JsonConvert.DeserializeObject<List<FieldDto>>(fieldsJson);
                }

                List<ListFieldDto> listfields = null;

                if (listFieldsJson is not null) 
                {
                    listfields = JsonConvert.DeserializeObject<List<ListFieldDto>>(listFieldsJson);
                }
                
                recordDto.FieldsJson = fields;
                recordDto.ListFieldsJson = listfields;

                if (recordDto.Annotations is not null)
                {
                    var data = JsonConvert.DeserializeObject<Dictionary<string, object>>(recordDto.Annotations.Values);
                }

                await _recordService.Create(recordDto);

                return Ok();
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }

        /// <summary>
        /// Updating an existing record.
        /// </summary>
        /// <param name="recordDto"></param>
        /// <returns>Boolean value about function execution.</returns>        
        /// <response code="200">Record updated.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="500">Something went wrong while updating record.</response>
        [HttpPut]
        public async Task<IActionResult> Update([FromForm] RecordForUpdateDto recordDto)
        {
            try
            {
                var fieldsJson = ModelState["Fields"]?.AttemptedValue;
                var listFieldsJson = ModelState["ListFields"]?.AttemptedValue;

                List<FieldDto> fields = null;

                if (fieldsJson is not null)
                {
                    fields = JsonConvert.DeserializeObject<List<FieldDto>>(fieldsJson);
                }

                List<ListFieldDto> listfields = null;

                if (listFieldsJson is not null)
                {
                    listfields = JsonConvert.DeserializeObject<List<ListFieldDto>>(listFieldsJson);
                }

                recordDto.FieldsJson = fields;
                recordDto.ListFieldsJson = listfields;

                var checker = await _recordService.Update(recordDto);

                if (!checker) return BadRequest();

                return Ok(checker);
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }

        /// <summary>
        /// Delete existing recîrd.
        /// </summary>
        /// <param name="recordId">Id of the record to be deleted.</param>
        /// <returns>Boolean value about function execution.</returns>        
        /// <response code="200">Record was deleted successfully.</response>
        /// <response code="400">Invalid id.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="404">Record was not found.</response>
        /// <response code="500">Something went wrong while deleting record.</response>
        [HttpDelete]
        public async Task<IActionResult> Delete(long recordId)
        {
            try
            {
                var checker = await _recordService.Delete(recordId);

                return Ok(checker);
            }
            catch (ANotFoundException ex)
            {
                return CreateProblemResult(this, 404, ex.Message);
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }
    }
}
