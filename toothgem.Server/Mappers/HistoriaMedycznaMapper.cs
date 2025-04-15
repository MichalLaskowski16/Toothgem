using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class HistoriaMedycznaMapper
    {
        public static HistoriaMedyczna ToHistoriaMedyczna(this HistoriaMedycznaDto historiaMedyczna)
        {
            return new HistoriaMedyczna
            {

                Opis = historiaMedyczna.Opis,
                WizytaId = historiaMedyczna.WizytaId,
                ZabId = historiaMedyczna.ZabId,


            };
        }
    }
}
