using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Faktura
{
    public int Id { get; set; }

    public string Sygnatura { get; set; } = null!;

    public DateTime Data { get; set; }

    public decimal Kwota { get; set; }

    public int Vat { get; set; }

    public decimal Nip { get; set; }

    public int WizytaId { get; set; }

    public virtual Wizytum Wizyta { get; set; } = null!;
}
