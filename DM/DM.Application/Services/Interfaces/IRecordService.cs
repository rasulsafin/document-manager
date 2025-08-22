using DM.Application.Dtos;
using DM.Application.Dtos.Record;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DM.Domain.Interfaces
{
    public interface IRecordService : IGetAccess
    {
        public Task<IEnumerable<RecordForReadDto>> GetByProject(long projectId);
        public RecordForReadDto GetById(long recordId);
        public Task<long> Create(RecordForCreateDto record);
        public Task<bool> Update(RecordForUpdateDto record);

        public Task<bool> Delete(long recordId);
        void Dispose();
    }
}
