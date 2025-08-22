using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace DM.Application.Dtos;
public class FileData
{
    public string FileName { get; set; }

    public string Mimetype { get; set; }

    public byte[] Data { get; set; }
}

public class RecordForReadDto : RecordDto
{
    public ICollection<int> CommentIds { get; set; }

    public ICollection<CommentForReadDto> Comments { get; set; }

    public IEnumerable<FileData> Files { get; set; }
}

