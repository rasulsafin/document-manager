using System.ComponentModel.DataAnnotations;

namespace DM.Application.Dtos;

public class AuthenticateRequest
{
    [Required]
    public string Login { get; set; }

    [Required]
    public string Password { get; set; }
}

