using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace DM.Domain.Entities
{
    public class Item : BaseEntity
    {
        [Required]
        public string Name { get; set; }

        [Required]
        public string RelativePath { get; set; }

        [Required]
        public long ProjectId { get; set; }

        public Project Project { get; set; }
        
        public ICollection<RecordItem> RecordItems { get; set; }

        public ICollection<Record> Records { get; set; }
    }
}
