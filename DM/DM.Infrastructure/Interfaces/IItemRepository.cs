using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using DM.Domain.Entities;

namespace DM.Core.DAL.Interfaces
{
    public interface IItemRepository<T> : IRepository<Item>
    {
        Task<IEnumerable<T>> GetAllByProject(long id);
        T Find(string fileName);
    }
}
