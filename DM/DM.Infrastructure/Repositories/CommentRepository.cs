using Microsoft.EntityFrameworkCore;
using DM.Domain.Entities;
using DM.Core.DAL.Interfaces;
using DM.Infrastructure;

namespace DM.Core.DAL.Repositories
{
    public class CommentRepository : ICommentRepository<Comment>
    {
        private readonly DmContext _dbContext;

        public CommentRepository(DmContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<bool> Create(Comment comment)
        {
            await _dbContext.Comments.AddAsync(comment);
            return true;
        }

        public void Update(Comment comment)
        {
            _dbContext.Entry(comment).State = EntityState.Modified;
        }

        public bool Delete(long? id)
        {
            Comment comment = _dbContext.Comments.Find(id);
            if (comment != null)
            {
                _dbContext.Comments.Remove(comment);
                return true;
            }
            return false;
        }

        public Comment GetById(long? id)
        {
            Comment comment = _dbContext.Comments.FirstOrDefault(y => y.Id == id);

            return comment;
        }

        public Task<IEnumerable<Comment>> GetAll()
        {
            throw new System.NotImplementedException();
        }
    }
}
