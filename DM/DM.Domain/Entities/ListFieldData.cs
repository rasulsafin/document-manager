using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DM.Domain.Entities
{
    public class ListFieldData : BaseEntity
    {
        public long ListFieldId { get; set; }

        public ListField ListField { get; set; }

        public long RecordId { get; set; }

        public Record Record { get; set; }

        public long SelectedId { get; set; }
    }
}
