import { useEffect,useState } from "react";
import { getStudents, createStudent, updateStudent } from "../services/APIService";


function StudentPage() {

    const[students,setStudents] = useState([]);
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[isLoading,setIsLoading] = useState(false);
  const[editingId,setEditingId] = useState(null);

    useEffect(
       () => {
        const fetchStudents = async ()=>{
            const students = await getStudents();
            console.log(students);
            setStudents(students);
        };
        fetchStudents();}
        ,[]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim()) {
            alert("Please fill in all fields");
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address");
            return;
        }
        
        try {
            setIsLoading(true);
          if (editingId) {
            await updateStudent(editingId, { name, email });
            setEditingId(null);
          } else {
            await createStudent({ name, email });
          }
            setName("");
            setEmail("");
            const updatedStudents = await getStudents();
            setStudents(updatedStudents);
        } catch (error) {
            alert("Failed to create student: " + error.message);
        } finally {
            setIsLoading(false);
        }
    };

      const handleEdit = (student) => {
        setName(student.name);
        setEmail(student.email);
        setEditingId(student.id);
      };

      const handleCancel = () => {
        setName("");
        setEmail("");
        setEditingId(null);
      };

  return (
    <div className="flex flex-row gap-3">
      <div className="flex flex-col mt-5 ml-5 bg-[#042034] w-[50%] h-auto p-5 rounded-xl">
        <h1 className="text-white text-2xl font-bold border-radius-2xl">{editingId ? "Edit Student" : "New Student"}</h1>
        <form className="flex flex-col gap-y-5 w-fullp-5" onSubmit={handleSubmit}>
            <div>
            <label htmlFor="student_name" className="block mb-2.5 text-sm text-white font-medium text-heading">Student name</label>
            <input type="text" id="student_name" value={name} onChange={(e) => setName(e.target.value)} className="bg-[#171e30] border border-default-medium text-heading text-white text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" required />
            </div>
            <div>
            <label htmlFor="student_email" className="block text-white mb-2.5 text-sm font-medium text-heading">Email</label>
            <input type="email" id="student_email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-[#171e30] border border-default-medium text-heading text-white text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" required />
            </div>
            <div>
            <div className="flex gap-2">
              <button type="submit" disabled={isLoading} className="text-white bg-blue-400 p-2 w-[100px] rounded-xl disabled:opacity-50">{editingId ? "Update" : "Create"}</button>
              {editingId && <button type="button" onClick={handleCancel} className="text-white bg-gray-600 p-2 w-[100px] rounded-xl">Cancel</button>}
            </div>
            </div>
        </form>
      </div>
      {/* Student list */}
      <div className="flex flex-col w-[50%] h-[50%] bg-[#042034]">
        <h1 className="text-white ml-5 mt-2 text-2xl font-bold">Student list</h1>
        <div className="flex flex-col gap-3 p-5">
          {Array.isArray(students) && students.length > 0 ? (
            students.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between rounded bg-slate-800 px-4 py-3 text-white"
              >
                <div>
                  <div className="text-lg font-semibold">{student.name}</div>
                  <div className="text-sm text-slate-300">{student.email}</div>
                </div>
                <div className="flex flex-row gap-2">
                  <button type="button" onClick={() => handleEdit(student)} className="px-2 py-2 border border-black-400 border-solid rounded">Edit</button>
                  <button className="px-2 py-2 border border-black-400 border-solid rounded">Delete</button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-slate-300">No students found.</div>
          )}
        </div>
      </div>
    </div>
  );
  
}

export default StudentPage;