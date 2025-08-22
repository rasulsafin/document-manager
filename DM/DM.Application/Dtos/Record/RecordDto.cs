using DM.Core;
using DM.Core.DAL.Enums;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json;

namespace DM.Application.Dtos;

public class RecordDto : BaseDto
{
    public string Name { get; set; }

    public string Description { get; set; }

    /// <summary>
    /// Responsible for a project.
    /// </summary>
    public string Executor { get; set; }

    public bool IsInArchive { get; set; }

    // Required date of fix.
    public DateTime FixDate { get; set; }

    public StatusEnum Status { get; set; }

    public PriorityEnum Priority { get; set; }

    public long? ModelId { get; set; }

    public Annotations Annotations { get; set; } 

    public long ProjectId { get; set; }

    public long? TemplateId { get; set; }

    public long? ParentId { get; set; }

    public ICollection<RecordDto> ChildRecords { get; set; }

    public ICollection<int> FieldIds { get; set; }

    public List<FieldDto> FieldsJson { get; set; }

    public List<ListFieldDto> ListFieldsJson { get; set; }

    public List<FieldDto> Fields { get; set; }

    public ICollection<int> ListFieldIds { get; set; }

    public List<ListFieldDto> ListFields { get; set; }
}

