import React, { useState } from "react";
import axios from "axios";
import "../css/AddStudentForm.css";

function AddStudentForm({ onStudentAdded }) {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [marks, setMarks] = useState([{ subject: "", mark: 0 }]);

  const handleChange = (index, field, value) => {
    const updatedMarks = [...marks];
    updatedMarks[index][field] = value;
    setMarks(updatedMarks);
  };

  const addSubjectField = () => {
    setMarks([...marks, { subject: "", mark: 0 }]);
  };

   const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !dob) {
    alert("Please fill in all fields");
    return;
  }

  for (let m of marks) {
    if (!m.subject || m.mark < 0 || m.mark > 100) {
      alert("Please check that all subjects are filled and marks are between 0-100");
      return;
    }
  }

  const student = { name, dob, marks };

  try {
    await axios.post("http://localhost:9090/students", student); 
    onStudentAdded();
    setName("");
    setDob("");
    setMarks([{ subject: "", mark: 0 }]);
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    alert("Error adding student. Check your inputs.");
  }
};

  return (
     <form className="form-container" onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      /><br />
      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
        required
      /><br />
      {marks.map((mark, index) => (
        <div key={index}>
          <input
            type="text"
            placeholder="Subject"
            value={mark.subject}
            onChange={(e) => handleChange(index, "subject", e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Mark"
            value={mark.mark}
            min="0"
            max="100"
            onChange={(e) => handleChange(index, "mark", parseInt(e.target.value))}
            required
          />
        </div>
      ))}
      <button type="button" onClick={addSubjectField}>Add Subject</button>
      <button type="submit">Submit</button>
    </form>
  );
}

export default AddStudentForm;