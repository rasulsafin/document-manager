using Microsoft.EntityFrameworkCore;
using DM.Core.DAL.Interfaces;
using DM.Domain.Entities;
using DM.Infrastructure;

namespace DM.Core.DAL.Repositories
{
    public class ItemRepository : IItemRepository<Item>
    {
        private readonly DmContext _dbContext;

        public ItemRepository(DmContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<IEnumerable<Item>> GetAllByProject(long id)
        {
            IEnumerable<Item> items = await _dbContext.Items
                .Where(x => x.ProjectId == id)
                .ToListAsync();

            return items;
        }

        public Item GetById(long? id)
        {
            Item item = _dbContext.Items.FirstOrDefault(y => y.Id == id);

            return item;
        }

        public async Task<bool> Create(Item item)
        {
            await _dbContext.Items.AddAsync(item);
            return true;
        }

        public Item Find(string fileName)
        {
            Item item = _dbContext.Items.FirstOrDefault(x => x.Name.Contains(fileName));
            return item;
        }

        public bool Delete(long? id)
        {
            Item item = _dbContext.Items.Find(id);
            if (item != null)
            {
                _dbContext.Items.Remove(item);
                return true;
            }
            return false;
        }

        public Task<IEnumerable<Item>> GetAll()
        {
            throw new NotImplementedException();
        }

        public void Update(Item item)
        {
            throw new NotImplementedException();
        }
    }
}
