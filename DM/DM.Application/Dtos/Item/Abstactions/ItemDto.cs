namespace DM.Application.Dtos;

public abstract class ItemDto : BaseDto
{
    public long ProjectId { get; set; }

    public string Name { get; set; }
}

