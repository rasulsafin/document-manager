using System.Collections.Generic;

namespace DM.Application.Dtos;
public class RecordTemplateDto
{
    public ICollection<int> RecordIds { get; set; }

    public ICollection<RecordDto> Records { get; set; }
}
