using crudApp.DTOs.Student;
using crudApp.Entities;
using crudApp.Repositories.Interfaces;
using crudApp.Hubs;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;

namespace crudApp.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly IStudentrepository studentrepository;
        private readonly IHubContext<StudentCountHub> hubContext;

        public StudentController(IStudentrepository studentrepository, IHubContext<StudentCountHub> hubContext)
        {
            this.studentrepository = studentrepository;
            this.hubContext = hubContext;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<StudentResponsedto>>> GetAll()
        {
            var students = await studentrepository.GetAllAsync();
            return Ok(students.Select(s => new StudentResponsedto { 
            
                Id = s.Id,
                Name = s.Name,
                Email = s.Email 
            }
            ));
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<StudentResponsedto>> GetById(int id)
        {
            var student = await studentrepository.GetByIdAsync(id);
            if (student == null) return NotFound();

            return Ok(new StudentResponsedto { Id = student.Id, Name = student.Name, Email = student.Email });
        }


        [HttpPost]
        public async Task<ActionResult<StudentResponsedto>> Create(CreateStudentDto dto)
        {
            var student = new Student
            {
                Name = dto.Name,
                Email = dto.Email
            };
            var createdStudent = await studentrepository.CreateAsync(student);

            var count = await studentrepository.GetCountAsync();
            await hubContext.Clients.All.SendAsync("ReceiveCount", count);

            return CreatedAtAction(nameof(GetById), new { id = createdStudent.Id }, new StudentResponsedto { Id = createdStudent.Id, Name = createdStudent.Name, Email = createdStudent.Email });
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<StudentResponsedto>> Update(int id, UpdateStudentDto dto)
        {
            var student = new Student
            {
                Name = dto.Name,
                Email = dto.Email
            };

            var updatedStudent = await studentrepository.UpdateAsync(id, student);

            if (updatedStudent == null)
            {
                return NotFound();
            }

            return Ok(new StudentResponsedto { Id = updatedStudent.Id, Name = updatedStudent.Name, Email = updatedStudent.Email });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await studentrepository.DeleteAsync(id);

            if (!deleted)
            {
                return NotFound();
            }

            var count = await studentrepository.GetCountAsync();
            await hubContext.Clients.All.SendAsync("ReceiveCount", count);

            return NoContent();
        }
    }
}
