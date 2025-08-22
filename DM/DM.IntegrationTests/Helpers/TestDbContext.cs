using System;

using Microsoft.EntityFrameworkCore;

using DM.Core.DAL;
using DM.Core.DAL.Repositories;
using DM.Infrastructure;

namespace DM.IntegrationTests.Helpers
{
    // Нужно для интеграционных тестов без использования моков (тестов типа: "если я введу Х получу ли я Y"), то есть для GET/GetById методов
    public class TestDbContext : IDisposable
    {
        public DmContext Context { get; private set; }
        public EFUnitOfWork UnitOfWork { get; private set; }

        public TestDbContext()
        {
            var options = new DbContextOptionsBuilder<DmContext>()
                .UseInMemoryDatabase(Guid.NewGuid().ToString())
                                  .Options;

            Context = new DmContext(options);
            UnitOfWork = new EFUnitOfWork(Context);
        }

        public void Dispose()
        {
            Context.Dispose();
        }
    }
}