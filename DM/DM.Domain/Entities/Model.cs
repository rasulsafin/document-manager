using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace DM.Domain.Entities
{
    public class Model : BaseEntity
    {
        #nullable enable
        [Key]
        public long Id { get; set; }
        public string? PreviewLink { get; set; }

        [Required]
        public string Name { get; set; }

        public string? FileName { get; set; }

        public IEnumerable<Record> Records { get; set; }

        public Project Project { get; set; }

        [Required]
        public long ProjectId { get; set; }
        
    }
}
