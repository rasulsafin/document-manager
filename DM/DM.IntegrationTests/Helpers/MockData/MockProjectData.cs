using DM.Application.Dtos;
using System;

namespace DM.IntegrationTests.Helpers.MockData
{
    public class MockProjectData
    {
        public static ProjectForReadDto PROJECT_FOR_READ = new()
        {
            Title = "Project - 1",
            IsInArchive = false,
            OrganizationId = 1,//TODO real id,
                               //TODO add Items
            CreatedAt = DateTime.Now,
        };

        public static ProjectForUpdateDto PROJECT_FOR_UPDATE = new()
        {
            Title = "Project - 2",
            IsInArchive = false,
            OrganizationId = 1,//TODO real id,
                               //TODO add Items
            CreatedAt = DateTime.Now,
        };
    }
}
