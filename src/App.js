import { BrowserRouter, Routes, Route } from "react-router-dom";
import './StudentForm.css';

import StudentForms from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Login from "./components/Login";

import Navbar from "./components/Navbar";

import About from"./Pages/About";


function App() {
    return (

    <BrowserRouter>

            <Routes>
               <Route path="/" element={<Login/>}/>
                <Route path="/StudentForm" element={<StudentForms/>} />
               <Route path="/StudentList" element={<StudentList/>}/>
               <Route path="/About" element={<About/>}/>
            </Routes>
            

    </BrowserRouter>
    );
}

export default App;