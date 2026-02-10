import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../Services/EmployeeService";

function AddEmployee() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const saveEmployee = (e) => {
    e.preventDefault();

    const employee = { firstName, lastName, email };

    EmployeeService.addEmployee(employee).then(() => {
      navigate("/employees");
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Add Employee</h2>

      <form onSubmit={saveEmployee} style={formStyle}>
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

const formStyle = {
  display: "flex",
  flexDirection: "column",
  width: "300px",
  gap: "10px"
};

export default AddEmployee;
