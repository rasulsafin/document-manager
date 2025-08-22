using DM.Application.Dtos;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DM.Domain.Interfaces
{
    public interface IProjectService : IGetAccess
    {
        Task<IEnumerable<ProjectForReadDto>> GetAll();
        Task<IEnumerable<ProjectForReadDto>> GetArchivedProjects();
        Task<bool> RestoreProject(long? projectId);
        ProjectForReadDto GetById(long? projectId);
        Task<long> Create(ProjectForReadDto project);
        Task<bool> Update(ProjectForUpdateDto project);
        Task<bool> Archive(long? projectId);
        void Dispose();
    }
}
