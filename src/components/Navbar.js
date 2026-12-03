import { Link } from "react-router-dom";
import "./../Navbar.css";

import About from "../Pages/About";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

function Navbar() {
  return (
    <div id="Navbar">
      <h2>Student management system</h2>

   <div id="Link">
   <Link to='/About'>Home</Link>
   <Link to='/StudentForm'>Form</Link>
   <Link to='/StudentList'>StudentList</Link>
      </div>
    </div>
    
  ); 
}

export default Navbar;