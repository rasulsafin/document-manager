using DM.Application.Dtos;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DM.Domain.Interfaces;

public interface IModelService
{
    public Task<ModelDto> CreateAsync(ModelForCreateDto dto);

    public Task<IEnumerable<ModelDto>> GetAllAsync();

    public Task<ModelDto> GetByIdAsync(long id);

    public Task DeleteAsync(long id);
}
