using DM.Core.FileManager.Abstractions;
using Minio;
using Minio.DataModel.Args;
using System;
using System.IO;
using System.Threading.Tasks;

namespace DM.Core.FileManager.Connections.MinIO
{
    public class MinIOManager : IFileManager
    {
        private readonly IMinioClient _client;

        private readonly string _bucketName;

        public MinIOManager(MinIOConfiguration config)
        {
            _bucketName = config.BucketName;

            _client = new MinioClient()
                   .WithEndpoint(config.Endpoint, config.Port)
                   .WithCredentials(config.AccessKey, config.SecretKey)
                   .WithRegion(config.Region) // doesn't work without it
                   .WithSSL(config.IsSecure)
                   .Build();
        }

        public async Task<Stream> DownloadFile(string fileName)
        {
            var memoryStream = new MemoryStream();

            var getObjectArgs = new GetObjectArgs()
                .WithBucket(_bucketName)
                .WithObject(fileName)
                .WithCallbackStream(stream => stream.CopyTo(memoryStream));

            await _client.GetObjectAsync(getObjectArgs);

            memoryStream.Position = 0;

            return memoryStream;

        }

        public async Task UploadFile(string fileName, string contentType, Stream stream)
        {
            //TODO: Content type
            // Make a bucket on the server, if not already present.
            // PS: bucket name cannot have uppercase in name.
            // if bucket has cyrillic symbols, minio throws error. So do something
            var putObjectArgs = new PutObjectArgs()
                .WithBucket(_bucketName)
                .WithObject(fileName)
                .WithStreamData(stream)
                .WithObjectSize(stream.Length)
                .WithContentType(contentType);

                await _client.PutObjectAsync(putObjectArgs).ConfigureAwait(false);
        }
    }
}
