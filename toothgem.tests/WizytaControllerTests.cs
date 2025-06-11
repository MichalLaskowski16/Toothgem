using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Moq;
using toothgem.Server.Controllers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;


public class WizytaControllerTests
{
    private readonly WizytaController _wizytaController;
    private readonly Mock<IWizytaRepository> _mockWizytaRepository;

    public WizytaControllerTests()
    {
        _mockWizytaRepository = new Mock<IWizytaRepository>();
        _wizytaController = new WizytaController(_mockWizytaRepository.Object);
    }

    [Fact]
    public async Task GetWizyta_ReturnsPaginatedResults()
    {
        var pageNumber = 1;
        var pageSize = 2;
        var search = "";

        var mockWizyty = new List<Wizytum>
        {
            new Wizytum {Id = 1, Status = "Zakończona", Data = DateTime.Now},
            new Wizytum {Id = 2, Status = "Zaplanowana", Data = DateTime.Now.AddDays(1)}
        };

        var metaData = new Dictionary<string, int>
        {
            {"totalRecords", 2 },
            {"totalPages", 1 }
        };

        _mockWizytaRepository.Setup(r => r.GetAllAsync(pageNumber, pageSize, search)).ReturnsAsync(mockWizyty);
        _mockWizytaRepository.Setup(r => r.GetTotalPages(pageSize, search)).ReturnsAsync(metaData);

        var result = await _wizytaController.GetWizyta(pageNumber, pageSize, search);

        var okResult = Assert.IsType<OkObjectResult>(result);

        var response = Assert.IsType<ApiResponse<object>>(okResult.Value);

        Assert.Equal(2, ((IEnumerable<object>)response.Results).Count());
        Assert.Equal(2, response.Meta["totalRecords"]);
        Assert.Equal(1, response.Meta["totalPages"]);

        _mockWizytaRepository.Verify(r => r.GetAllAsync(pageNumber, pageSize, search), Times.Once);
        _mockWizytaRepository.Verify(r => r.GetTotalPages(pageSize, search), Times.Once);
    }
}
