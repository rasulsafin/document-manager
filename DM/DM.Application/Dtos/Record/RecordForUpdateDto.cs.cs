using DM.Core.DAL.Enums;
using DM.Core;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DM.Application.Dtos.Record
{
    public class RecordForUpdateDto : RecordDto
    {  

        public IEnumerable<IFormFile> Files { get; set; }

    }
}
