using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DM.Core.FileManager.Connections.MinIO
{
    public class MinIOConfiguration
    {
        public string Endpoint { get; set; }
        
        public int Port { get; set; }
        
        public string AccessKey { get; set; }
        
        public string SecretKey { get; set; }
        
        public bool IsSecure { get; set; }
        
        public string BucketName { get; set; }

        public string Region { get; set; }
    }
}
