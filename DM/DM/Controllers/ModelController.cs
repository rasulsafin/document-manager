using DM.Application.Dtos;
using DM.Domain.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DM.Controllers
{
    [ApiController]
    [Route("api/model")]
    public class ModelController : ControllerBase
    {
        private readonly IModelService _modelService;

        public ModelController(IModelService modelService)
        {
            _modelService = modelService;
        }

        [HttpPost]
        public async Task<ModelDto> CreateAsync([FromForm] ModelForCreateDto dto)
        {
            var createdDto = await _modelService.CreateAsync(dto);
            return createdDto;
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetByIdAsync(long id)
        {
            try
            {
                var model = await _modelService.GetByIdAsync(id);

                return Ok(model);
            }
            catch (NullReferenceException)
            {
                return NotFound();
            }
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsync(long id)
        {
            await _modelService.DeleteAsync(id);

            return NoContent();
        }
    }
}
