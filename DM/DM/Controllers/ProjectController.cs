using System.Threading.Tasks;
using System.Collections.Generic;

using Microsoft.AspNetCore.Mvc;

using DM.Domain.Interfaces;
using DM.Domain.Services;
using DM.Domain.Infrastructure.Exceptions;

using DM.Validators.Attributes;

using static DM.Validators.ServiceResponsesValidator;
using DM.Core.DAL.Enums;
using DM.Application.Dtos;
using System.Linq;
using DM.Domain.Entities;

namespace DM.Controllers
{
    [ApiController]
    [Authorize]
    [Route("api/project")]
    public class ProjectController : ControllerBase
    {
        private readonly UserDto _currentUser;
        private readonly IProjectService _projectService;
        private readonly IUserProjectService _userProjectService;
        private readonly IRecordService _recordService;
        private readonly IModelService _modelService;

        public ProjectController(CurrentUserService currentUserService, IProjectService projectService,
            IUserProjectService userProjectService, IRecordService recordService, IModelService modelService)
        {
            _currentUser = currentUserService.CurrentUser;
            _projectService = projectService;
            _userProjectService = userProjectService;
            _recordService = recordService;
            _modelService = modelService;
        }

        [HttpGet("{projectId}/models")]
        public async Task<IEnumerable<ModelDto>> GetAllAsync()
        {
            var modelDtos = await _modelService.GetAllAsync();
            return modelDtos;
        }

        [HttpGet("{projectId}/records")]
        public async Task<IActionResult> GetRecordsByProjectId(long projectId)
        {
            if (projectId <= 0)
            {
                return BadRequest("Project ID must be greater than 0.");
            }

            var records = await _recordService.GetByProject(projectId);

            if (records == null || !records.Any())
            {
                return Ok(new List<Record>());
            }

            return Ok(records);
        }


        /// <summary>
        /// Get list of all existing projects.
        /// </summary>
        /// <returns>List of projects.</returns>
        /// <response code="200">Projects list fetched.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="500">Something went wrong while fetching the projects.</response>
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var projects = await _projectService.GetAll();
                return Ok(projects);
            }
            catch (AccessDeniedException ex)
            {
                return CreateProblemResult(this, 403, ex.Message);
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }

        /// <summary>
        /// Get archived projects.
        /// </summary>
        /// <returns>List of archived projects.</returns>
        /// <response code="200">Archived projects fetched successfully.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="500">Something went wrong while fetching archived projects.</response>
        [HttpGet("archive")]
        public async Task<IActionResult> GetArchivedProjects()
        {
            try
            {
                // Получаем список архивных проектов
                var archivedProjects = await _projectService.GetArchivedProjects();

                return Ok(archivedProjects);
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }


        [HttpPut("restore")]
        public async Task<IActionResult> RestoreProject([FromQuery] long projectId)
        {
            var result = await _projectService.RestoreProject(projectId);

            if (result)
            {
                return Ok("Проект успешно восстановлен");
            }

            return BadRequest("Не удалось восстановить проект");
        }


        /// <summary>
        /// Get project by their id
        /// </summary>
        /// <param name="projectId"></param>
        /// <returns>Project Id</returns>
        /// <response code="200">Project found.</response>
        /// <response code="400">Invalid id.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="404">Could not find project.</response>
        /// <response code="500">Something went wrong while fetching the project.</response>
        [HttpGet("{projectId}")]
        public async Task<IActionResult> GetById(long projectId)
        {
            try
            {
                var project = _projectService.GetById(projectId);

                if (project == null)
                    return NotFound();

                return Ok(project);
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
        /// Create new project.
        /// </summary>
        /// <param name="projectDto"></param>
        /// <returns>Id of created project.</returns>        
        /// <response code="200">Project created.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="500">Something went wrong while creating new project.</response>
        [HttpPost]
        public async Task<IActionResult> Create(ProjectForReadDto projectDto)
        {
            try
            {
                var id = await _projectService.Create(projectDto);

                return Ok(id);
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }

        /// <summary>
        /// Updating an existing project.
        /// </summary>
        /// <param name="projectDto"></param>
        /// <returns>Boolean value about function execution.</returns>        
        /// <response code="200">Project updated.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="500">Something went wrong while updating project.</response>
        [HttpPut]
        public async Task<IActionResult> Update(ProjectForUpdateDto projectDto)
        {
            try
            {
                var checker = await _projectService.Update(projectDto);

                if (!checker) return BadRequest();

                return Ok(checker);
            }
            catch (DocumentManagementException ex)
            {
                return CreateProblemResult(this, 500, ex.Message);
            }
        }

        /// <summary>
        /// Delete existing project.
        /// </summary>
        /// <param name="projectId">Id of the project to be deleted.</param>
        /// <returns>Boolean value about function execution.</returns>        
        /// <response code="200">Project was deleted successfully.</response>
        /// <response code="400">Invalid id.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="404">Project was not found.</response>
        /// <response code="500">Something went wrong while deleting project.</response>
        [HttpDelete]
        public async Task<IActionResult> Archive(long projectId)
        {
            var checker = await _projectService.Archive(projectId);

            return Ok(checker);
        }

        /// <summary>
        /// Add user to project.
        /// </summary>
        /// <param name="userProjectDto"></param>
        /// <returns>Boolean value about function execution.</returns>        
        /// <response code="200">User added.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="404">User or project was not found.</response>
        /// <response code="500">Something went wrong when adding to the project.</response>
        [HttpPost("addToProject")]
        public async Task<IActionResult> AddToProject(UserProjectDto userProjectDto)
        {
            try
            {
                var checker = await _userProjectService.AddToProject(userProjectDto);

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

        /// <summary>
        /// Adding a list of users to the project.
        /// </summary>
        /// <param name="userProjectDto"></param>
        /// <returns>Boolean value about function execution.</returns>        
        /// <response code="200">Users added.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="404">User or project was not found.</response>
        /// <response code="500">Something went wrong when adding to the project.</response>
        [HttpPost("addUserListToProject")]
        public async Task<IActionResult> AddToProjects(List<UserProjectDto> userProjectDto)
        {
            try
            {
                var checker = await _userProjectService.AddToProjects(userProjectDto);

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

        /// <summary>
        /// Deleting a user from a project.
        /// </summary>
        /// <param name="userId"></param>
        /// <param name="projectId"></param>
        /// <returns>Boolean value about function execution.</returns>        
        /// <response code="200">Project deleted.</response>
        /// <response code="403">Access denied.</response>
        /// <response code="404">UserProject not found</response>
        /// <response code="500">Something went wrong when deleting the user.</response>
        [HttpDelete("deleteUserFromProject")]
        public async Task<IActionResult> DeleteFromProject(long userId, long projectId)
        {
            try
            {
                var checker = await _userProjectService.DeleteFromProject(userId, projectId);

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
