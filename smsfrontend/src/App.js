import React, { useState } from "react";
import AddStudentForm from "./components/AddStudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => {
    console.log("Triggered refresh");
    setRefresh((prev) => !prev);
  };

  return (
    <div>
      <h1>Student Management System</h1>
      <AddStudentForm onStudentAdded={triggerRefresh} />
      <StudentTable refresh={refresh} /> 
    </div>
  );
}

export default App;
