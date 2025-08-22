using System.Collections.Generic;

namespace DM.Application.Dtos;
public class OrganizationForUpdateDto : OrganizationDto
{
    public ICollection<int> UserIds { get; set; }

    public ICollection<UserDto> Users { get; set; }

    public ICollection<int> ProjectIds { get; set; }

    public ICollection<ProjectDto> Projects { get; set; }
}
