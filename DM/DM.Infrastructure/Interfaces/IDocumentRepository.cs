using DM.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DM.Core.DAL.Interfaces
{
    public interface IDocumentRepository<T> : IRepository<Document>
    {
    }
}
