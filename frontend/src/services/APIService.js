import axios from "axios";


const API = axios.create({
    baseURL: "https://localhost:8080/api",
});


export default API;

export const getStudents = async () => {
    try{
        const response = await API.get("/Student");
        return response.data;
    }
    catch(error){
            console.error("Error response:", error.response?.data ?? error.message);
            throw error;

    }
}

export const createStudent = async (studentData) => {
    try{
        const response = await API.post("/Student", studentData);
        return response.data;
    }
    catch(error){
            console.error("Error creating student:", error.response?.data ?? error.message);
            throw error;
    }
}

export const updateStudent = async (studentId, studentData) => {
    try{
        const response = await API.put(`/Student/${studentId}`, studentData);
        return response.data;
    }
    catch(error){
            console.error("Error updating student:", error.response?.data ?? error.message);
            throw error;
    }
}
