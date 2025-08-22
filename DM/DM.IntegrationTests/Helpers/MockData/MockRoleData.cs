using DM.Application.Dtos;
using System;

namespace DM.IntegrationTests.Helpers.MockData
{
    public class MockRoleData
    {
        public static RoleForCreateDto ROLE_FOR_CREATE = new()
        {
            Name = "Test Role",
            Description = "Description about Test Role",
            //TODO add permissions
            CreatedAt = DateTime.Now,
        };

        public static RoleForUpdateDto ROLE_FOR_UPDATE = new()
        {
            Name = "Test Role",
            Description = "Description about Test Role",
            CreatedAt = DateTime.Now,
        };
    }
}
