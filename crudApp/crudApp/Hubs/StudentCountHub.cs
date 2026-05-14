using crudApp.Repositories.Interfaces;
using Microsoft.AspNetCore.SignalR;

namespace crudApp.Hubs
{
    public class StudentCountHub : Hub
    {
        private readonly IStudentrepository _studentRepository;

        public StudentCountHub(IStudentrepository studentRepository)
        {
            _studentRepository = studentRepository;
        }

        public override async Task OnConnectedAsync()
        {
            var count = await _studentRepository.GetCountAsync();
            await Clients.Caller.SendAsync("ReceiveCount", count);
            
            await base.OnConnectedAsync();
        }
    }
}
