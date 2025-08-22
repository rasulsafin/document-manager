using System.Collections.Generic;

namespace DM.Domain.Entities
{
    public class DocumentTemplate : Template
    {
        public ICollection<Document> Documents { get; set; }
    }
}
