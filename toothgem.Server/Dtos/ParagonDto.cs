
namespace toothgem.Server.Dtos;

public partial class ParagonDto
{

    public string Sygnatura { get; set; } = null!;

    public DateTime Data { get; set; }

    public decimal Kwota { get; set; }

    public int Vat { get; set; }

    public int WizytaId { get; set; }

}