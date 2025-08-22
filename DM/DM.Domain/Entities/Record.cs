using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using DM.Core;
using DM.Core.DAL.Enums;


namespace DM.Domain.Entities
{
    /// <summary>
    /// Task associated with the project
    /// </summary>
    public class Record : BaseEntity
    {
        public string Name { get; set; }

        public string Description { get; set; }

        public string Executor { get; set; }

        public bool IsInArchive { get; set; }

        public DateTime FixDate { get; set; }

        public StatusEnum Status { get; set; } = StatusEnum.NotDefined;

        public PriorityEnum Priority { get; set; }

        public Annotations Annotations { get; set; }

        public long? ParentRecordId { get; set; }

        public Record ParentRecord { get; set; }

        [Required]
        public long ProjectId { get; set; }

        public Project Project { get; set; }

        public long? TemplateId { get; set; }

        public Template Template { get; set; }
        public long? ModelId { get; set; }

        public Model Model { get; set; }

        public ICollection<Record> ChildRecords { get; set; }

        public ICollection<Field> Fields { get; set; }

        public ICollection<ListField> ListFields { get; set; }

        public ICollection<FieldData> FieldDatas { get; set; }

        public ICollection<ListFieldData> ListFieldDatas { get; set; }

        public ICollection<Comment> Comments { get; set; }

        public ICollection<RecordItem> RecordItems { get; set; }

        public ICollection<Item> Items { get; set; }
    }
}
