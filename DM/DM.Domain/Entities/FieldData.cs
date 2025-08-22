using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DM.Domain.Entities
{
    public class FieldData : BaseEntity
    {
        public long FieldId { get; set; }

        public Field Field { get; set; }

        public long RecordId { get; set; }

        public Record Record { get; set; }

        public string Text { get; set; }
    }
}
