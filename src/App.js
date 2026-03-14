import React from "react";
import StudentList from "./StudentList";
import AddStudent from "./AddStudent";

function App() {
  return (
    <div style={{padding:"20px"}}>
      <h1>Student Management System</h1>

      <AddStudent />

      <hr/>

      <StudentList />

    </div>
  );
}

export default App;