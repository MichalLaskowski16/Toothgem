using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using FluentAssertions;
using Microsoft.AspNetCore.Mvc;
using Moq;
using toothgem.Server.Controllers;
using toothgem.Server.Dtos;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

public class PracownikControllerTests
{
    private readonly Mock<IPracownikRepository> _pracownikRepositoryMock;
    private readonly Mock<IWizytaRepository> _wizytaRepositoryMock;
    private readonly PracownikController _pracownikController;

    public PracownikControllerTests()
    {
        _pracownikRepositoryMock = new Mock<IPracownikRepository>();
        _wizytaRepositoryMock = new Mock<IWizytaRepository>();

        _pracownikController = new PracownikController(_pracownikRepositoryMock.Object, _wizytaRepositoryMock.Object);
    }
    [Fact]
    public async Task createPracownik_ReturnsOk_WhenDataIsValid()
    {


        var dto = new PracownikRequestDto
        {
            Email = "test@example.com",
            Imie = "Jan",
            Nazwisko = "Kowalski",
            RolaId = 1,     // Przypisana rola Lekarza
            SpecjalizacjaIds = new List<int> { 1 }
        };

        var pracownik = new Pracownik
        {
            Id = 1,
            Email = "test@example.com",
            Haslo = "testHaslo123",
            Imie = "Jan",
            Nazwisko = "Kowalski",
            Pesel = 12345678901,
            Telefon = 123456789,
            Zarobki = 5000,
            AdresId = 1,
            RolaId = 1,
            Adres = new Adre
            {
                Id = 1,
                Ulica = "Testowa",
                NrDomu = 12,
                NrMieszkania = 3,
                Miejscowosc = "Miasto"
            },
            Rola = new Rola
            {
                Id = 1,
                Nazwa = "Lekarz"
            },
        };

        _pracownikRepositoryMock
            .Setup(repo => repo.CreateAsync(It.IsAny<Pracownik>()))
            .ReturnsAsync((Pracownik p) =>
            {
                p.Id = 1;
                return p;
            });

        _pracownikRepositoryMock
            .Setup(r => r.GetByIdAsync(It.IsAny<int>()))
            .ReturnsAsync(pracownik);

        var result = await _pracownikController.CreatePracownik(dto);

        var okResult = Assert.IsType<OkObjectResult>(result);
        _pracownikRepositoryMock.Verify(r => r.AddSpecjalizacjaToLekarzAsync(1, 1), Times.Once());


    }

}