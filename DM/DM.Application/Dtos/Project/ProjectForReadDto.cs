using System.Collections.Generic;

namespace DM.Application.Dtos;
public class ProjectForReadDto : ProjectDto
{
    public ICollection<int> ItemIds { get; set; }

    public ICollection<ItemLocalDto> Items { get; set; }

    public ICollection<int> UserIds { get; set; }

    public ICollection<UserDto> Users { get; set; }

    public ICollection<int> TemplateIds { get; set; }

    public ICollection<TemplateDto> Templates { get; set; }

}

