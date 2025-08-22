using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using DM.Core.DAL.Enums;
using System.Collections;
using System.Collections.Generic;

namespace DM.Domain.Entities
{
    public class Field : BaseEntity
    {
        [Required]
        public string Name { get; set; }
        public string Data { get; set; }
        public bool IsMandatory { get; set; }

        public FieldEnum Type { get; set; }

        public long? TemplateId { get; set; }
        public Template Template { get; set; }

        public long? RecordId { get; set; }
        public Record Record { get; set; }

        public ICollection<FieldData> FieldDatas { get; set; }
    }
}
