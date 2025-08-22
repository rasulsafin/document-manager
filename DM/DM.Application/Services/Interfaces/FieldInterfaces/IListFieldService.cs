using DM.Application.Dtos;
using System.Threading.Tasks;

namespace DM.Domain.Interfaces
{
    public interface IListFieldService : IGetAccess
    {
        public Task<bool> Delete(long id);
        public Task<bool> Create(ListFieldDto listFieldModel);
        void Dispose();
    }
}
