using DM.Application.Dtos;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DM.Domain.Interfaces
{
    public interface IUserProjectService : IGetAccess
    {
        public Task<bool> AddToProject(UserProjectDto userProject);
        public Task<bool> AddToProjects(List<UserProjectDto> userProjects);
        public Task<bool> DeleteFromProject(long userId, long projectId);
        void Dispose();
    }
}
