using Microsoft.AspNetCore.Http;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace DM.Application.Dtos
{
    public class ModelForCreateDto
    {
        #nullable enable
        public string? PreviewLink { get; set; }

        public IFormFile? FormFile { get; init; }

        public long ProjectId { get; set; }
    }
}
