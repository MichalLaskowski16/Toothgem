using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class ReceptaMapper
    {
        public static ReceptaResponsePacjentDto ToReceptaDtoPacjent(this Recepta receptaModel)
        {
            return new ReceptaResponsePacjentDto
            {
                Id = receptaModel.Id,
                Data = receptaModel.Data,
                Lek = receptaModel.Lek,
                PacjentId = receptaModel.PacjentId,
                PracownikId = receptaModel.PracownikId,
                Opis = receptaModel.Opis
            };
        }

        public static Recepta ToRecepta(this ReceptaRequestDto receptaRequest)
        {
            return new Recepta
            {
                Data = receptaRequest.Data,
                Lek = receptaRequest.Lek,
                PacjentId = receptaRequest.PacjentId,
                PracownikId = receptaRequest.PracownikId,
                Opis = receptaRequest.Opis

            };
        }
    }
}
