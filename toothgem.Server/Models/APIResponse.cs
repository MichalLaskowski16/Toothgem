using System.Text.Json.Serialization;

namespace toothgem.Server.Models
{
    public class ApiResponse<T>
    {
        [JsonPropertyName("results")]
        public IEnumerable<T> Results { get; set; }

        [JsonPropertyName("meta")]
        public Dictionary<string, int> Meta { get; set; }
    }
}
