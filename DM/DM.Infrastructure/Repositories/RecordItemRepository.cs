using DM.Domain.Entities;
using DM.Core.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using DM.Infrastructure;

namespace DM.Core.DAL.Repositories
{
    public class RecordItemRepository : IRecordItemRepository<RecordItem>
    {
        private readonly DmContext _dbContext;

        public RecordItemRepository(DmContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<bool> Create(RecordItem recordItem)
        {
            await _dbContext.RecordItems.AddAsync(recordItem);
            return true;
        }

        public bool Delete(long? id)
        {
            throw new NotImplementedException();
        }

        public async Task<IEnumerable<RecordItem>> GetAll()
        {
            var recordItems = await _dbContext.RecordItems.ToListAsync();

            return recordItems;
        }

        public RecordItem GetById(long? id)
        {
            throw new NotImplementedException();
        }

        public void Update(RecordItem item)
        {
            throw new NotImplementedException();
        }
    }
}
