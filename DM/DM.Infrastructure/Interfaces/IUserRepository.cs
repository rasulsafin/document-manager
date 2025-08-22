using System.Threading.Tasks;
using DM.Domain.Entities;
using Microsoft.EntityFrameworkCore.ChangeTracking;

namespace DM.Core.DAL.Interfaces
{
    public interface IUserRepository<T> : IRepository<User>
    {
        Task<User> Authenticate(string login);

        Task<EntityEntry<User>> CreateUserWithProjects(T item);
    }
}
