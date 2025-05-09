using toothgem.Server.Models;

namespace toothgem.Server.Repositories
{
    public interface IWizytaZabiegRepository
    {
        public Task<WizytaZabiegi?> CreateAsync(WizytaZabiegi wizytaZabiegi);
        public Task<WizytaZabiegi?> RemoveAsync(int id);
    }
}
