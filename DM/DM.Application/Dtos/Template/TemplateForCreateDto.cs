using System.Collections.Generic;
namespace DM.Application.Dtos;
public class TemplateForCreateDto : TemplateDto
{
    public ICollection<int> FieldIds { get; set; }
    public ICollection<FieldDto> Fields { get; set; }

    public ICollection<int> ListFieldIds { get; set; }
    public ICollection<ListFieldDto> ListFields { get; set; }
}

