using System.ComponentModel.DataAnnotations;

namespace crudApp.DTOs.Student
{
    public class UpdateStudentDto
    {
        [Required]
        [StringLength(100)]
        public string Name { get; set; }

        [Required]
        [EmailAddress]
        public string Email { get; set; }
    }
}