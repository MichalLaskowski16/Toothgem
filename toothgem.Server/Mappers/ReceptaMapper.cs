using toothgem.Server.Dtos;
using toothgem.Server.Models;

namespace toothgem.Server.Mappers
{
    public static class ReceptaMapper
    {
        public static ReceptaResponsePacjentDto ToReceptaDtoPacjent(this Receptum receptaModel)
        {
            return new ReceptaResponsePacjentDto
            {
                Id = receptaModel.Id,
                Data = receptaModel.Data,
                Lek = receptaModel.Lek,
                
            };
        }
    }
}
