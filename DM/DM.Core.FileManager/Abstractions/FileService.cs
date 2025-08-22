using Microsoft.AspNetCore.Http;
using System.IO;
using System.Threading.Tasks;

namespace DM.Core.FileManager.Abstractions
{
    public abstract class FileService
    {
        public abstract Task UploadFile(IFormFile formFile);

        public abstract Task<Stream> DownloadFile(string fileName);
    }
}
