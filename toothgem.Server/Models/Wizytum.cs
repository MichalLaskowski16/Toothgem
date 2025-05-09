using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Wizytum
{
    public int Id { get; set; }

    public DateTime Data { get; set; }
    public TimeSpan GodzinaOd { get; set; }
    public TimeSpan GodzinaDo { get; set; }

    public int PacjentId { get; set; }

    public int PracownikId { get; set; }

    public int PlacowkaId { get; set; }

    public string Status { get; set; } = null!;
    public string Opis { get; set; } = null!;

    public virtual ICollection<Faktura> Fakturas { get; set; } = new List<Faktura>();
    public virtual ICollection<HistoriaMedyczna> HistoriaMedycznas { get; set; } = new List<HistoriaMedyczna>();
    public virtual Pacjent Pacjent { get; set; } = null!;
    public virtual ICollection<Paragon> Paragons { get; set; } = new List<Paragon>();
    public virtual Placowka Placowka { get; set; } = null!;
    public virtual Pracownik Pracownik { get; set; } = null!;
    public virtual ICollection<WizytaZabiegi> WizytaZabiegis { get; set; } = new List<WizytaZabiegi>();
}