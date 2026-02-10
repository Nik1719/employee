import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeService from "../Services/EmployeeService";

function UpdateEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  // State variables
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");

  // Fetch employee details on load
  useEffect(() => {
    EmployeeService.getEmployeeById(id).then((response) => {
      setName(response.data.firstName);   // <-- map backend firstName
      setSurname(response.data.lastName); // <-- map backend lastName
      setEmail(response.data.email);
    });
  }, [id]);

  // Update employee
  const updateEmployee = (e) => {
    e.preventDefault();

    // Map frontend state to backend field names
    const employee = {
      firstName: name,
      lastName: surname,
      email: email,
    };

    EmployeeService.updateEmployee(id, employee)
      .then(() => {
        navigate("/employees"); // redirect to employee list
      })
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Update Employee</h2>

      <form onSubmit={updateEmployee}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Surname:</label>
          <input
            type="text"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "15px" }}>
          Update
        </button>
      </form>
    </div>
  );
}

export default UpdateEmployee;
