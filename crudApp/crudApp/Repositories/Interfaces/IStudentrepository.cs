using crudApp.Entities;

namespace crudApp.Repositories.Interfaces
{
    public interface IStudentrepository
    {
        Task<IEnumerable<Student>> GetAllAsync();
        
        Task<int> GetCountAsync();

        Task<Student> CreateAsync(Student student);

        Task<Student?> GetByIdAsync(int id);
        
        Task<Student?> UpdateAsync(int id, Student student);
        
        Task<bool> DeleteAsync(int id);
    }
}
