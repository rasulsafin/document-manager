using DM.Core.FileManager.Abstractions;
using Microsoft.AspNetCore.Http;
using System;
using System.IO;
using System.Threading.Tasks;

namespace DM.Core.FileManager
{
    public class LocalFileService : FileService
    {
        public override async Task<Stream> DownloadFile(string fileName)
        {
            var safeFileName = Path.GetFileName(fileName);

            var filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, safeFileName);
            if (!File.Exists(filePath))
            {
                return new MemoryStream();
            }
            var byteArray = await File.ReadAllBytesAsync(filePath);
            return new MemoryStream(byteArray);
        }

        public override async Task UploadFile(IFormFile formFile)
        {
            var safeFileName = Path.GetFileName(formFile.FileName);

            var filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, safeFileName);

            using var stream = new FileStream(filePath, FileMode.Create);
            await formFile.CopyToAsync(stream);
        }
    }
}
