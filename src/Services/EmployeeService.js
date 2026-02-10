import axios from "axios";

const BASE_URL = "http://localhost:8080";

class EmployeeService {

  getAllEmployees() {
    return axios.get(`${BASE_URL}/getAllEmployees`);
  }

  addEmployee(employee) {
    return axios.post(`${BASE_URL}/addEmployee`, employee);
  }

  getEmployeeById(id) {
    return axios.get(`${BASE_URL}/getEmployee/${id}`);
  }

  updateEmployee(id, employee) {
    return axios.put(`${BASE_URL}/updateEmployee/${id}`, employee);
  }

  deleteEmployee(id) {
    return axios.delete(`${BASE_URL}/deleteEmployee/${id}`);
  }
}

export default new EmployeeService();
