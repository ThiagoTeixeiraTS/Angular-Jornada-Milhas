using JornadaMilhas.Api.Data;
using JornadaMilhas.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JornadaMilhas.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ViagensController :ControllerBase
    {
        private readonly AppDbContext _context; // Supondo que você usa Entity Framework

        public ViagensController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public async Task<IActionResult> SalvarViagem([FromBody] UsuarioViagem model)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            _context.UsuariosViagens.Add(model);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Viagem salva com sucesso!", id = model.Id });
        }

    }
}
