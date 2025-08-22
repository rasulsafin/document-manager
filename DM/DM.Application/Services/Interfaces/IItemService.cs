using System.Collections.Generic;
using System.Threading.Tasks;

using Microsoft.AspNetCore.Http;
using DM.Application.Dtos;

namespace DM.Domain.Interfaces
{
    public interface IItemService : IGetAccess
    {
        public Task<IEnumerable<ItemLocalDto>> GetAll(long projectId);

        public ItemLocalDto GetById(long itemId);

        public Task<long> Create(ItemLocalDto item, IFormFile file);

        public Task<bool> Delete(string fileName);

        public ItemLocalDto Find(string fileName);

        public Task CreateFile(IFormFile file);

        public void LinkItem(int projectId, int recordId);


        void Dispose();
    }
}
