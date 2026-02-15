namespace JornadaMilhas.Api.Models
{
    public class UsuarioViagem
    {
        public int Id { get; set; }
        public string NomeCompleto { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string EstadoDestino { get; set; } = string.Empty;
        public DateTime DataViagem { get; set; }
        public int TipoPassagem { get; set; } // 1: Econômica, 2: Executiva
        public bool AceitaNotificacoes { get; set; }
        public DateTime DataCadastro { get; set; } = DateTime.Now;
    }
}
