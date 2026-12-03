
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./../StudentList.css";
import Navbar from "../components/Navbar";
function StudentList() {
  const [students, setStudents] = useState([]);

  // Load students from localStorage
  const loadStudents = () => {
    const savedStudents =
      JSON.parse(localStorage.getItem("students")) || [];

    setStudents(savedStudents);
  };

  // Load when page opens
  useEffect(() => {
    loadStudents();
  }, []);

  // Delete one student
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      const updatedStudents = students.filter(
        (student) => student.id !== id
      );

      localStorage.setItem(
        "students",
        JSON.stringify(updatedStudents)
      );

      setStudents(updatedStudents);
    }
  };

  // Delete all students
  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to delete all students?")) {
      localStorage.removeItem("students");
      setStudents([]);
    }
  };

  return (
    <div class="StudentList">
  <Navbar/>
      <h1>Student Details</h1>

      {/* Add Student Button */}
      <Link to="/studentform" className="add-student-btn">
         Add Student
      </Link>

      {/* Clear All Button */}
      {students.length > 0 && (
        <button
          className="clear-btn"
          onClick={handleClearAll}
        >
          Clear All
        </button>
      )}

      {/* Student Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Course</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.gender}</td>
                  <td>{student.dob}</td>
                  <td>{student.course}</td>
                  <td>{student.address}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="no-data">
                  No students registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default StudentList;

