using System.Collections.Generic;
namespace DM.Application.Dtos;
public class UserForCreateDto : UserDto
{
    public ICollection<int> ProjectsIds { get; set; }
    public ICollection<ProjectDto> Projects { get; set; }
}
