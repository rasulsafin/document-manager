using System.Threading.Tasks;
using DM.Core.DAL.Enums;

namespace DM.Domain.Interfaces
{
    public interface IGetAccess
    {
        public Task<bool> GetAccess(long roleId, ActionEnum action);
    }
}
