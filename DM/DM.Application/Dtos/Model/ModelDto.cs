using System.Collections.Generic;

namespace DM.Application.Dtos
{
    public class ModelDto
    {
        public long Id { get; set; }

        public string Name { get; set; }

        public string PreviewLink { get; set; }

        public ModelFileData ModelFileData { get; set; }

        public IEnumerable<RecordForReadDto> Records { get; set; }

        public long ProjectId { get; set; }
    }
}
