using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using DM.Core.DAL.Enums;

namespace DM.Domain.Entities
{
    public class ListField : BaseEntity
    {
        [Required]
        public string Name { get; set; }
        public bool IsMandatory { get; set; }

        public FieldEnum Type { get; set; }

        public long? TemplateId { get; set; }
        public Template Template { get; set; }

        public long? RecordId { get; set; }
        public Record Record { get; set; }

        public ICollection<List> Lists { get; set; }

        public ICollection<ListFieldData> ListFieldDatas { get; set; }
    }
}
