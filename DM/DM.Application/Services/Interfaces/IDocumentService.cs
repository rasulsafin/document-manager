using System.Collections.Generic;
using System.Threading.Tasks;
using DM.Application.Dtos;

namespace DM.Domain.Interfaces
{
    public interface IDocumentService : IGetAccess
    {
        public Task<IEnumerable<DocumentDto>> GetAll();
        public DocumentDto GetById(long documentId);
        public Task<long> Create(DocumentDto document);
        public Task<bool> Update(DocumentDto document);
        public Task<bool> Delete(long documentId);
        void Dispose();
    }
}
