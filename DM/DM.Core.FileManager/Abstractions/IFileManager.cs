using System.IO;
using System.Threading.Tasks;

namespace DM.Core.FileManager.Abstractions
{
    public interface IFileManager
    {
        public Task<Stream> DownloadFile(string fileName);

        public Task UploadFile(string fileName, string contentType, Stream stream);
    }
}
