import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import EmployeeService from "../Services/EmployeeService";


function EmployeeList() {

  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    EmployeeService.getAllEmployees().then((response) => {
      setEmployees(response.data);
    });
  }, []);

  const deleteEmployee = (id) => {
    EmployeeService.deleteEmployee(id).then(() => {
      setEmployees(employees.filter(emp => emp.id !== id));
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ color: "#34495e" }}>Employee List</h2>

      <table style={tableStyle}>
        <thead>
          <tr style={{ backgroundColor: "#3498db", color: "white" }}>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(employee => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>
                <button style={updateBtn}
                  onClick={() => navigate(`/update/${employee.id}`)}>
                  Update
                </button>

                <button style={deleteBtn}
                  onClick={() => deleteEmployee(employee.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  backgroundColor: "white",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

const updateBtn = {
  backgroundColor: "#27ae60",
  color: "white",
  border: "none",
  padding: "5px 10px",
  marginRight: "5px",
  cursor: "pointer"
};

const deleteBtn = {
  backgroundColor: "#e74c3c",
  color: "white",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer"
};

export default EmployeeList;
