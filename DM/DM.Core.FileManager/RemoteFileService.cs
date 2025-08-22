using DM.Core.FileManager.Abstractions;
using Microsoft.AspNetCore.Http;
using System;
using System.IO;
using System.Threading.Tasks;

namespace DM.Core.FileManager
{
    public class RemoteFileService : FileService
    {
        private readonly IFileManager _fileManager;

        public RemoteFileService(IFileManager fileManager)
        {
            this._fileManager = fileManager;
        }

        public override async Task<Stream> DownloadFile(string fileName)
        {
            try
            {
                var stream = await _fileManager.DownloadFile(fileName);

                return stream;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message, ex);
            }
        }

        public override async Task UploadFile(IFormFile formFile)
        {
            try
            {
                using var stream = formFile.OpenReadStream();
                await _fileManager.UploadFile(formFile.FileName, formFile.ContentType, stream);
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }
    }
}
