using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Moq;
using toothgem.Server.Controllers;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

public class RtgControllerTests
{
    private readonly RtgController _rtgController;
    private readonly Mock<IRtgRepository> _mockRtgRepository;

    public RtgControllerTests()
    {
        _mockRtgRepository = new Mock<IRtgRepository>();
        _rtgController = new RtgController(_mockRtgRepository.Object);
    }

    [Fact]
    public async Task CreateRTG_ReturnsOk_IfDataIsValid()
    {
        var mockFile = GetMockFormFile("fake image content", "test.jpg");
        var pacjentId = 1;
        var opis = "Test Opis RTG";
        var data = DateOnly.FromDateTime(DateTime.Today);

        var result = await _rtgController.CreateRTG(mockFile, pacjentId, opis, data);

        var okResult = Assert.IsType<OkObjectResult>(result);
        var returnedRtg = Assert.IsType<Rtg>(okResult.Value);

        Assert.Equal(pacjentId, returnedRtg.PacjentId);
        Assert.Equal(opis, returnedRtg.Opis);
        Assert.Equal(data, returnedRtg.Data);
        Assert.NotNull(returnedRtg.Zdjecie);

        _mockRtgRepository.Verify(r => r.CreateAsync(It.IsAny<Rtg>()), Times.Once);
    }

    private IFormFile GetMockFormFile(string content, string fileName)
    {
        var stream = new MemoryStream(Encoding.UTF8.GetBytes(content));
        return new FormFile(stream, 0, stream.Length, "file", fileName)
        {
            Headers = new HeaderDictionary(),
            ContentType = "image/jpeg"
        };
    }
}
