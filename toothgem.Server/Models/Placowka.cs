using System;
using System.Collections.Generic;

namespace toothgem.Server.Models;

public partial class Placowka
{
    public int Id { get; set; }

    public string Nazwa { get; set; } = null!;

    public virtual ICollection<CzasPracy> CzasPracies { get; set; } = new List<CzasPracy>();

    public virtual ICollection<MaterialPlacowka> MaterialPlacowkas { get; set; } = new List<MaterialPlacowka>();

    public virtual ICollection<Wizytum> Wizyta { get; set; } = new List<Wizytum>();
}
