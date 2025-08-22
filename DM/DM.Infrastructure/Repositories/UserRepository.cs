using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using DM.Domain.Entities;
using DM.Core.DAL.Interfaces;
using DM.Infrastructure;

namespace DM.Core.DAL.Repositories
{
    public class UserRepository : IUserRepository<User>
    {
        private readonly DmContext _dbContext;

        public UserRepository(DmContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<User> Authenticate(string login)
        {
            try {
                User user = await _dbContext.Users.Include(x => x.Role)
                    .FirstOrDefaultAsync(x => x.Login == login || x.Email == login);

                return user;
            }
            catch (Exception ex) {
                throw new Exception(ex.Message, ex);
            }
        }

        public async Task<IEnumerable<User>> GetAll()
        {
            IEnumerable<User> users = await _dbContext.Users.Include(x => x.UserProjects).ThenInclude(y => y.Project)
                .Include(x => x.Role)
                .ToListAsync();

            return users;
        }

        public User GetById(long? id)
        {
            User user = _dbContext.Users.Include(x => x.UserProjects).ThenInclude(y => y.Project)
                .Include(x => x.Role)
                .FirstOrDefault(y => y.Id == id);

            return user;
        }

        public async Task<bool> Create(User user)
        {
            await _dbContext.Users.AddAsync(user);
            return true;
        }

        public async Task<EntityEntry<User>> CreateUserWithProjects(User user)
        {
            var result = await _dbContext.Users.AddAsync(user);
            return result;
        }

        public void Update(User user)
        {
            _dbContext.Entry(user).State = EntityState.Modified;
        }

        public bool Delete(long? id)
        {
            User user = _dbContext.Users.Find(id);
            if (user != null)
            {
                _dbContext.Users.Remove(user);
                return true;
            }
            return false;
        }
    }
}
