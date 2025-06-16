using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using toothgem.Server.Models;
using toothgem.Server.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers().AddNewtonsoftJson(options => { options.SerializerSettings.ReferenceLoopHandling = ReferenceLoopHandling.Ignore; });

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<ToothgemdbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("AZURE_SQL_CONNECTIONSTRING"));
});

builder.Services.AddScoped<IAdresRepository, AdresRepository>();
builder.Services.AddScoped<ICzasPracyRepository, CzasPracyRepository>();
builder.Services.AddScoped<IPracownikRepository, PracownikRepository>();
builder.Services.AddScoped<IPacjentRepository, PacjentRepository>();
builder.Services.AddScoped<IPlacowkaRepository, PlacowkaRepository>();
builder.Services.AddScoped<IZabiegRepository, ZabiegRepository>();
builder.Services.AddScoped<IMaterialRepository, MaterialRepository>();
builder.Services.AddScoped<IParagonRepository, ParagonRepository>();
builder.Services.AddScoped<IFakturaRepository, FakturaRepository>();
builder.Services.AddScoped<IWizytaRepository, WizytaRepository>();
builder.Services.AddScoped<IZwolnienieRepository, ZwolnienieRepository>();
builder.Services.AddScoped<IReceptaRepository, ReceptaRepository>();
builder.Services.AddScoped<IHistoriaMedycznaRepository, HistoriaMedycznaRepository>();
builder.Services.AddScoped<IWizytaZabiegRepository, WizytaZabiegRepository>();
builder.Services.AddScoped<IMaterialPlacowkaRepository, MaterialPlacowkaRepository>();
builder.Services.AddScoped<IRtgRepository, RtgRepository>();
builder.Services.AddScoped<ISpecjalizacjaRepository, SpecjalizacjaRepository>();
builder.Logging.AddConsole();
var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();
app.UseCors(x => x
                .AllowAnyMethod()
                .AllowAnyHeader()
                .SetIsOriginAllowed(origin => true) // allow any origin
                .AllowCredentials());
// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
    app.UseDeveloperExceptionPage();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();