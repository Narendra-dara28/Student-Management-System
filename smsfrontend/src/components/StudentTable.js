import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/StudentTable.css";

function StudentTable({ refresh }) {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    console.log("Fetching students from backend...");

    axios.get("http://localhost:9090/students")
      .then((response) => {
        console.log(">>> Full students API response:", response);
        console.log(">>> Data field from response:", response.data);

        if (Array.isArray(response.data)) {
          setStudents(response.data);
        } else {
          console.error("Expected array, got:", response.data);
          setStudents([]);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch students", error);
        setStudents([]);
      });
  }, [refresh]);

  return (
    <div className="student-table-container">
      <h2 className="title">Student List</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Average Mark</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.dob}</td>
              <td>{student.averageMark ? student.averageMark.toFixed(2) : "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
