using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class RtgMapper
    {
        public static RtgDto ToRtgDto(this Rtg rtgModel)
        {
            return new RtgDto
            {
                PacjentId = rtgModel.PacjentId,
                Data = rtgModel.Data,
                Zdjecie = rtgModel.Zdjecie,
                Opis = rtgModel.Opis
            };
        }

        public static Rtg ToRtg(this RtgDto rtgModel)
        {

            return new Rtg
            {
                PacjentId = rtgModel.PacjentId,
                Data = rtgModel.Data,
                Zdjecie = rtgModel.Zdjecie,
                Opis = rtgModel.Opis
            };
        }
    }
}
