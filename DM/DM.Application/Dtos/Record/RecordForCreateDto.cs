using Microsoft.AspNetCore.Http;
using System.Collections.Generic;

namespace DM.Application.Dtos;

public class RecordForCreateDto : RecordDto
{
    public ICollection<int> ListChildIds { get; set; }

    public IEnumerable<IFormFile> Files { get; set; }

}
