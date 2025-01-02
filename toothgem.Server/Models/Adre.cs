using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Adre
{
    public int Id { get; set; }

    public string? Ulica { get; set; }

    public int NrDomu { get; set; }

    public int? NrMieszkania { get; set; }

    public string Miejscowosc { get; set; } = null!;

    public virtual ICollection<Pacjent> Pacjents { get; set; } = new List<Pacjent>();

    public virtual ICollection<Pracownik> Pracowniks { get; set; } = new List<Pracownik>();
}
