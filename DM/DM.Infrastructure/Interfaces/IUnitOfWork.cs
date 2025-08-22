using System;
using System.Threading.Tasks;
using DM.Domain.Entities;

namespace DM.Core.DAL.Interfaces
{
    public interface IUnitOfWork : IDisposable
    {
        IUserRepository<User> Users { get; }

        IProjectRepository<Project> Projects { get; }

        IUserProjectRepository<UserProject> UserProjects { get; }

        ITemplateRepository<Template> Templates { get; }

        IRecordRepository<Record> Records { get; }

        IRecordItemRepository<RecordItem> RecordItems { get; }

        IRoleRepository<Role> Roles { get; }

        IPermissionRepository<Permission> Permissions { get; }

        IItemRepository<Item> Items { get; }

        IOrganizationRepository<Organization> Organizations { get; }

        ICommentRepository<Comment> Comments { get; }

        IFieldRepository<Field> Fields { get; }

        IListFieldRepository<ListField> ListFields { get; }

        IDocumentRepository<Document> Documents { get; }

        void Save();

        Task SaveAsync();
    }
}
