using DM.Application.Dtos;
using System;

namespace DM.IntegrationTests.Helpers.MockData
{
    public class MockPermissionData
    {
        public static PermissionDto PERMISSION_WITH_ALL_ACCESS_DTO= new()
        {
            //TODO real id,
            Create = true,
            Read = true,
            Update = true,
            Delete = true,
            CreatedAt = DateTime.Now,
        };
    }
}
