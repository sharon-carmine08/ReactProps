
import React, { useState } from "react";
import "./App.css";

function Student(props) {
  return (
    <div className="details">
      <h2>Student Details</h2>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [student, setStudent] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    setStudent({ name, age });

    setName("");
    setAge("");
  }

  return (
    <div className="container">
      <h2>React Props Example</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <button type="submit">Submit</button>
      </form>

      {student && (
        <Student name={student.name} age={student.age} />
      )}
    </div>
  );
}

export default App;
