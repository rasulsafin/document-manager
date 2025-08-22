using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using DM.Core.DAL.Enums;

namespace DM.Domain.Entities
{
    public class Permission : BaseEntity
    {
        public bool Create { get; set; }
        public bool Read { get; set; }
        public bool Update { get; set; }
        public bool Delete { get; set; }

        public PermissionEnum Type { get; set; }

        [Required]
        public long RoleId { get; set; }
        public Role Role { get; set; }
    }
}