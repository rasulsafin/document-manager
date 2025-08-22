using System.Collections.Generic;
using System.Threading.Tasks;
using DM.Domain.Entities;
using DM.Core.DAL.Enums;

namespace DM.Core.DAL.Interfaces
{
    public interface IPermissionRepository<T> : IRepository<Permission>
    {
        Task<IEnumerable<T>> GetAllByRole(long roleId);
        Task<T> GetByRoleAndType(long roleId, PermissionEnum permission);
    }
}
