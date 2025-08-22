using System.ComponentModel.DataAnnotations;

namespace DM.Domain.Entities
{
    public class Comment : BaseEntity
    {
        public string Text { get; set; }

        [Required]
        public long UserId { get; set; }
        public User User { get; set; }

        [Required]
        public long RecordId { get; set; }
        public Record Record { get; set; }
    }
}