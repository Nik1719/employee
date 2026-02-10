import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./Components/Home";
import EmployeeList from "./Components/EmployeeList";
import AddEmployee from "./Components/AddEmployee";
import UpdateEmployee from "./Components/UpdateEmployee";

function App() {
  return (
    <Router>
      <div style={{ backgroundColor: "#f4f6f9", minHeight: "100vh" }}>
        
        <nav style={{
          backgroundColor: "#2c3e50",
          padding: "15px"
        }}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/employees" style={linkStyle}>View Employees</Link>
          <Link to="/add" style={linkStyle}>Add Employee</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/add" element={<AddEmployee />} />
          <Route path="/update/:id" element={<UpdateEmployee />} />
        </Routes>
      </div>
    </Router>
  );
}

const linkStyle = {
  color: "white",
  marginRight: "20px",
  textDecoration: "none",
  fontWeight: "bold"
};

export default App;
