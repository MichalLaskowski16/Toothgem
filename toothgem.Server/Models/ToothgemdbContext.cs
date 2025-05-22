using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace toothgem.Server.Models;

public partial class ToothgemdbContext : DbContext
{
    public ToothgemdbContext()
    {
    }

    public ToothgemdbContext(DbContextOptions<ToothgemdbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Adre> Adres { get; set; }

    public virtual DbSet<CzasPracy> CzasPracies { get; set; }

    public virtual DbSet<Faktura> Fakturas { get; set; }

    public virtual DbSet<HistoriaMedyczna> HistoriaMedycznas { get; set; }

    public virtual DbSet<LekarzSpecjalizacja> LekarzSpecjalizacjas { get; set; }

    public virtual DbSet<Material> Materials { get; set; }

    public virtual DbSet<MaterialPlacowka> MaterialPlacowkas { get; set; }

    public virtual DbSet<MaterialZabieg> MaterialZabiegs { get; set; }

    public virtual DbSet<Pacjent> Pacjents { get; set; }

    public virtual DbSet<Paragon> Paragons { get; set; }

    public virtual DbSet<Placowka> Placowkas { get; set; }

    public virtual DbSet<Pracownik> Pracowniks { get; set; }

    public virtual DbSet<Recepta> Recepta { get; set; }

    public virtual DbSet<Rola> Rolas { get; set; }

    public virtual DbSet<Rtg> Rtgs { get; set; }

    public virtual DbSet<Specjalizacja> Specjalizacjas { get; set; }

    public virtual DbSet<WizytaZabiegi> WizytaZabiegis { get; set; }

    public virtual DbSet<Wizytum> Wizyta { get; set; }

    public virtual DbSet<Zab> Zabs { get; set; }

    public virtual DbSet<Zabieg> Zabiegs { get; set; }

    public virtual DbSet<Zwolnienie> Zwolnienies { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=localhost\\MSSQLSERVER001;Database=toothgemdb;Trusted_Connection=True;TrustServerCertificate=Yes");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Adre>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Adres_pk");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Miejscowosc)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("miejscowosc");
            entity.Property(e => e.NrDomu).HasColumnName("nr_domu");
            entity.Property(e => e.NrMieszkania).HasColumnName("nr_mieszkania");
            entity.Property(e => e.Ulica)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("ulica");
        });

        modelBuilder.Entity<CzasPracy>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Czas_Pracy_pk");

            entity.ToTable("Czas_Pracy");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.CzasDo)
                .HasPrecision(0)
                .HasColumnName("czas_do");
            entity.Property(e => e.CzasOd)
                .HasPrecision(0)
                .HasColumnName("czas_od");
            entity.Property(e => e.Data).HasColumnName("data");
            entity.Property(e => e.PlacowkaId).HasColumnName("Placowka_id");
            entity.Property(e => e.PracownikId).HasColumnName("Pracownik_id");

            entity.HasOne(d => d.Placowka).WithMany(p => p.CzasPracies)
                .HasForeignKey(d => d.PlacowkaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Czas_Pracy_Placowka");

            entity.HasOne(d => d.Pracownik).WithMany(p => p.CzasPracies)
                .HasForeignKey(d => d.PracownikId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Czas_Pracy_Pracownik");
        });

        modelBuilder.Entity<Faktura>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Faktura_pk");

            entity.ToTable("Faktura");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Data)
                .HasColumnType("datetime")
                .HasColumnName("data");
            entity.Property(e => e.Kwota)
                .HasColumnType("money")
                .HasColumnName("kwota");
            entity.Property(e => e.Nip).HasColumnName("NIP");
            entity.Property(e => e.Sygnatura)
                .HasMaxLength(15)
                .IsUnicode(false)
                .HasColumnName("sygnatura");
            entity.Property(e => e.Vat).HasColumnName("vat");
            entity.Property(e => e.WizytaId).HasColumnName("Wizyta_id");

            entity.HasOne(d => d.Wizyta).WithMany(p => p.Fakturas)
                .HasForeignKey(d => d.WizytaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Faktura_Wizyta");
        });

        modelBuilder.Entity<HistoriaMedyczna>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Historia_Medyczna_pk");

            entity.ToTable("Historia_Medyczna");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Opis)
                .HasColumnType("text")
                .HasColumnName("opis");
            entity.Property(e => e.WizytaId).HasColumnName("Wizyta_id");
            entity.Property(e => e.ZabId).HasColumnName("Zab_id");

            entity.HasOne(d => d.Wizyta).WithMany(p => p.HistoriaMedycznas)
                .HasForeignKey(d => d.WizytaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Wyniki_Wizyta");

            entity.HasOne(d => d.Zab).WithMany(p => p.HistoriaMedycznas)
                .HasForeignKey(d => d.ZabId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Historia_Medyczna_Zab");
        });

        modelBuilder.Entity<LekarzSpecjalizacja>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Lekarz_Specjalizacja_pk");

            entity.ToTable("Lekarz_Specjalizacja");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.PracownikId).HasColumnName("Pracownik_id");
            entity.Property(e => e.SpecjalizacjaId).HasColumnName("Specjalizacja_id");

            entity.HasOne(d => d.Pracownik).WithMany(p => p.LekarzSpecjalizacjas)
                .HasForeignKey(d => d.PracownikId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Lekarz_Specjalizacja_Pracownik");

            entity.HasOne(d => d.Specjalizacja).WithMany(p => p.LekarzSpecjalizacjas)
                .HasForeignKey(d => d.SpecjalizacjaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Lekarz_Specjalizacja_Specjalizacja");
        });

        modelBuilder.Entity<Material>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Material_pk");

            entity.ToTable("Material");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Nazwa)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("nazwa");
        });

        modelBuilder.Entity<MaterialPlacowka>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Material_Placowka_pk");

            entity.ToTable("Material_Placowka");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Ilosc).HasColumnName("ilosc");
            entity.Property(e => e.MaterialId).HasColumnName("Material_id");
            entity.Property(e => e.PlacowkaId).HasColumnName("Placowka_id");

            entity.HasOne(d => d.Material).WithMany(p => p.MaterialPlacowkas)
                .HasForeignKey(d => d.MaterialId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Material_Placowka_Material");

            entity.HasOne(d => d.Placowka).WithMany(p => p.MaterialPlacowkas)
                .HasForeignKey(d => d.PlacowkaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Material_Placowka_Placowka");
        });

        modelBuilder.Entity<MaterialZabieg>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Material_Zabieg_pk");

            entity.ToTable("Material_Zabieg");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.MaterialId).HasColumnName("Material_id");
            entity.Property(e => e.MaterialIlosc).HasColumnName("material_ilosc");
            entity.Property(e => e.WizytaZabiegiId).HasColumnName("Wizyta_Zabiegi_id");

            entity.HasOne(d => d.Material).WithMany(p => p.MaterialZabiegs)
                .HasForeignKey(d => d.MaterialId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Material_Zabieg_Material");

            entity.HasOne(d => d.WizytaZabiegi).WithMany(p => p.MaterialZabiegs)
                .HasForeignKey(d => d.WizytaZabiegiId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Material_Zabieg_Wizyta_Zabiegi");
        });

        modelBuilder.Entity<Pacjent>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Pacjent_pk");

            entity.ToTable("Pacjent");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.AdresId).HasColumnName("Adres_id");
            entity.Property(e => e.Email)
                .HasMaxLength(35)
                .IsUnicode(false)
                .HasColumnName("email");
            entity.Property(e => e.Haslo)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("haslo");
            entity.Property(e => e.Imie)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("imie");
            entity.Property(e => e.Nazwisko)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("nazwisko");
            entity.Property(e => e.Pesel)
                .HasColumnType("numeric(11, 0)")
                .HasColumnName("pesel");
            entity.Property(e => e.Telefon)
                .HasColumnType("numeric(9, 0)")
                .HasColumnName("telefon");

            entity.HasOne(d => d.Adres).WithMany(p => p.Pacjents)
                .HasForeignKey(d => d.AdresId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Pacjent_Adres");
        });

        modelBuilder.Entity<Paragon>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Paragon_pk");

            entity.ToTable("Paragon");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Data)
                .HasColumnType("datetime")
                .HasColumnName("data");
            entity.Property(e => e.Kwota)
                .HasColumnType("money")
                .HasColumnName("kwota");
            entity.Property(e => e.Sygnatura)
                .HasMaxLength(15)
                .IsUnicode(false)
                .HasColumnName("sygnatura");
            entity.Property(e => e.Vat).HasColumnName("vat");
            entity.Property(e => e.WizytaId).HasColumnName("Wizyta_id");

            entity.HasOne(d => d.Wizyta).WithMany(p => p.Paragons)
                .HasForeignKey(d => d.WizytaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Paragon_Wizyta");
        });

        modelBuilder.Entity<Placowka>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Placowka_pk");

            entity.ToTable("Placowka");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Nazwa)
                .HasMaxLength(30)
                .IsUnicode(false);
        });

        modelBuilder.Entity<Pracownik>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Pracownik_pk");

            entity.ToTable("Pracownik");

            entity.HasIndex(e => e.Pesel, "Pracownik_ak_pesel").IsUnique();

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.AdresId).HasColumnName("Adres_id");
            entity.Property(e => e.Email)
                .HasMaxLength(35)
                .IsUnicode(false)
                .HasColumnName("email");
            entity.Property(e => e.Haslo)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("haslo");
            entity.Property(e => e.Imie)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("imie");
            entity.Property(e => e.Nazwisko)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("nazwisko");
            entity.Property(e => e.Pesel)
                .HasColumnType("numeric(11, 0)")
                .HasColumnName("pesel");
            entity.Property(e => e.RolaId).HasColumnName("Rola_id");
            entity.Property(e => e.Telefon)
                .HasColumnType("numeric(9, 0)")
                .HasColumnName("telefon");
            entity.Property(e => e.Zarobki)
                .HasColumnType("decimal(10, 2)")
                .HasColumnName("zarobki");

            entity.HasOne(d => d.Adres).WithMany(p => p.Pracowniks)
                .HasForeignKey(d => d.AdresId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Pracownik_Adres");

            entity.HasOne(d => d.Rola).WithMany(p => p.Pracowniks)
                .HasForeignKey(d => d.RolaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Pracownik_Rola");
        });

        modelBuilder.Entity<Recepta>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Recepta_pk");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Data).HasColumnName("data");
            entity.Property(e => e.Lek)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("lek");
            entity.Property(e => e.Opis)
                .HasColumnName("opis")
                .HasMaxLength(1000);
            entity.Property(e => e.PacjentId).HasColumnName("Pacjent_id");
            entity.Property(e => e.PracownikId).HasColumnName("Pracownik_id");

            entity.HasOne(d => d.Pacjent).WithMany(p => p.Recepta)
                .HasForeignKey(d => d.PacjentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Recepta_Pacjent");

            entity.HasOne(d => d.Pracownik).WithMany(p => p.Recepta)
                .HasForeignKey(d => d.PracownikId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Recepta_Pracownik");
        });

        modelBuilder.Entity<Rola>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Rola_pk");

            entity.ToTable("Rola");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Nazwa)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("nazwa");
        });

        modelBuilder.Entity<Rtg>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("RTG_pk");

            entity.ToTable("RTG");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Data).HasColumnName("data");
            entity.Property(e => e.Opis)
                .HasColumnType("text")
                .HasColumnName("opis");
            entity.Property(e => e.PacjentId).HasColumnName("Pacjent_id");
            entity.Property(e => e.Zdjecie)
                .HasColumnType("image")
                .HasColumnName("zdjecie");

            entity.HasOne(d => d.Pacjent).WithMany(p => p.Rtgs)
                .HasForeignKey(d => d.PacjentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("RTG_Pacjent");
        });

        modelBuilder.Entity<Specjalizacja>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Specjalizacja_pk");

            entity.ToTable("Specjalizacja");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Nazwa)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("nazwa");
        });

        modelBuilder.Entity<WizytaZabiegi>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Wizyta_Zabiegi_pk");

            entity.ToTable("Wizyta_Zabiegi");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Ilosc).HasColumnName("ilosc");
            entity.Property(e => e.WizytaId).HasColumnName("Wizyta_id");
            entity.Property(e => e.ZabId).HasColumnName("Zab_id");
            entity.Property(e => e.ZabiegId).HasColumnName("Zabieg_id");

            entity.HasOne(d => d.Wizyta).WithMany(p => p.WizytaZabiegis)
                .HasForeignKey(d => d.WizytaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Wizyta_Zabiegi_Wizyta");

            entity.HasOne(d => d.Zab).WithMany(p => p.WizytaZabiegis)
                .HasForeignKey(d => d.ZabId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Wizyta_Zabiegi_Zab");

            entity.HasOne(d => d.Zabieg).WithMany(p => p.WizytaZabiegis)
                .HasForeignKey(d => d.ZabiegId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Wizyta_Zabiegi_Zabieg");
        });

        modelBuilder.Entity<Wizytum>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Wizyta_pk");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Data)
                .HasColumnType("datetime")
                .HasColumnName("data");
            entity.Property(e => e.PacjentId).HasColumnName("Pacjent_id");
            entity.Property(e => e.PlacowkaId).HasColumnName("Placowka_id");
            entity.Property(e => e.PracownikId).HasColumnName("Pracownik_id");
            entity.Property(e => e.Status)
                .HasMaxLength(20)
                .IsUnicode(false);

            entity.HasOne(d => d.Pacjent).WithMany(p => p.Wizyta)
                .HasForeignKey(d => d.PacjentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Wizyta_Pacjent");

            entity.HasOne(d => d.Placowka).WithMany(p => p.Wizyta)
                .HasForeignKey(d => d.PlacowkaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Wizyta_Placowka");

            entity.HasOne(d => d.Pracownik).WithMany(p => p.Wizyta)
                .HasForeignKey(d => d.PracownikId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Wizyta_Pracownik");
        });

        modelBuilder.Entity<Zab>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Zab_pk");

            entity.ToTable("Zab");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.GoraDol)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("gora_dol");
            entity.Property(e => e.Nazwa)
                .HasMaxLength(30)
                .IsUnicode(false)
                .HasColumnName("nazwa");
            entity.Property(e => e.PrawoLewo)
                .HasMaxLength(10)
                .IsUnicode(false)
                .HasColumnName("prawo_lewo");
        });

        modelBuilder.Entity<Zabieg>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Zabieg_pk");

            entity.ToTable("Zabieg");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Cena)
                .HasColumnType("decimal(10, 2)")
                .HasColumnName("cena");
            entity.Property(e => e.Nazwa)
                .HasMaxLength(50)
                .IsUnicode(false)
                .HasColumnName("nazwa");
        });

        modelBuilder.Entity<Zwolnienie>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("Zwolnienie_pk");

            entity.ToTable("Zwolnienie");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.DataDo).HasColumnName("data_do");
            entity.Property(e => e.DataOd).HasColumnName("data_od");
            entity.Property(e => e.DataWystawienia).HasColumnName("data_wystawienia");
            entity.Property(e => e.Opis)
                .HasColumnName("opis")
                .HasMaxLength(1000);
            entity.Property(e => e.PacjentId).HasColumnName("Pacjent_id");
            entity.Property(e => e.PracownikId).HasColumnName("Pracownik_id");

            entity.HasOne(d => d.Pacjent).WithMany(p => p.Zwolnienies)
                .HasForeignKey(d => d.PacjentId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Zwolnienie_Pacjent");

            entity.HasOne(d => d.Pracownik).WithMany(p => p.Zwolnienies)
                .HasForeignKey(d => d.PracownikId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("Zwolnienie_Pracownik");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
