using System.Collections.Generic;

namespace DM.Application.Dtos;
public class DocumentTemplateDto : TemplateDto
{
    public ICollection<int> DocumentIds { get; set; }

    public ICollection<DocumentDto> Documents { get; set; }
}
