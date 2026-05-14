import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import StudentPage from './pages/StudentPage'
import DashboardPage from './pages/DashboardPage'
import { Routes, Route, BrowserRouter, Link } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <div className="bg-[#020617] h-screen w-screen flex flex-col justify-start">
        <div className="border-b border-gray-700">
          <h1 className="mt-4 ml-8 text-2xl font-semibold text-left text-white text-5xl mb-4">
            Students and Courses
          </h1>
          <div className="flex gap-4 ml-8 mb-4">
            <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
              Dashboard
            </Link>
            <Link to="/students" className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition">
              Students
            </Link>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/students" element={<StudentPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
