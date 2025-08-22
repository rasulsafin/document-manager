using DM.Domain.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DM.Core.DAL.Interfaces
{
    public interface ITemplateRepository<T> : IRepository<Template>
    {
        Task<IEnumerable<Template>> GetAllOfProject(long? id);
    }
}
