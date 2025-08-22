using System.Collections.Generic;

namespace DM.Domain.Entities
{
    public class RecordTemplate : Template
    {
        public ICollection<Record> Records { get; set; }
    }
}
