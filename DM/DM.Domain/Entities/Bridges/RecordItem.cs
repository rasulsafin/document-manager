using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DM.Domain.Entities
{
    [Table("RecordItem")]
    public class RecordItem
    {
        [Required]
        public long RecordId { get; set; }

        public Record Record { get; set; }

        [Required]
        public long ItemId { get; set; }

        public Item Item { get; set; }
    }
}
