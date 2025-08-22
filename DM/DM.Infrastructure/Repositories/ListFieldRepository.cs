using System.Collections.Generic;
using System.Threading.Tasks;
using DM.Domain.Entities;
using DM.Core.DAL.Interfaces;
using DM.Infrastructure;

namespace DM.Core.DAL.Repositories
{
    public class ListFieldRepository : IListFieldRepository<ListField>
    {
        private readonly DmContext _dbContext;

        public ListFieldRepository(DmContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<bool> Create(ListField listField)
        {
            await _dbContext.ListField.AddAsync(listField);
            return true;
        }

        public bool Delete(long? id)
        {
            ListField listField = _dbContext.ListField.Find(id);
            if (listField != null)
            {
                _dbContext.ListField.Remove(listField);
                return true;
            }
            return false;
        }

        public Task<IEnumerable<ListField>> GetAll()
        {
            throw new System.NotImplementedException();
        }

        public ListField GetById(long? id)
        {
            throw new System.NotImplementedException();
        }

        public void Update(ListField item)
        {
            throw new System.NotImplementedException();
        }
    }
}
