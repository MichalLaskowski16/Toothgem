using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Pracownik
{
    public int Id { get; set; }

    public string Email { get; set; } = null!;

    public string Haslo { get; set; } = null!;

    public string Imie { get; set; } = null!;

    public string Nazwisko { get; set; } = null!;

    public decimal Pesel { get; set; }

    public decimal Telefon { get; set; }

    public decimal Zarobki { get; set; }

    public int AdresId { get; set; }

    public int RolaId { get; set; }

    public virtual Adre Adres { get; set; } = null!;

    public virtual ICollection<CzasPracy> CzasPracies { get; set; } = new List<CzasPracy>();

    public virtual ICollection<LekarzSpecjalizacja> LekarzSpecjalizacjas { get; set; } = new List<LekarzSpecjalizacja>();

    public virtual ICollection<Receptum> Recepta { get; set; } = new List<Receptum>();

    public virtual Rola Rola { get; set; } = null!;

    public virtual ICollection<Wizytum> Wizyta { get; set; } = new List<Wizytum>();

    public virtual ICollection<Zwolnienie> Zwolnienies { get; set; } = new List<Zwolnienie>();
}
