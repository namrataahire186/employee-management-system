import { useState, useEffect } from "react";
import "./App.css";
import EmployeeCard from "./components/EmployeeCard";
import AddEmployee from "./components/AddEmployee";

type Employee = {
  id: number;
  name: string;
  role: string;
  email: string;
};

function App() {
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("All");

  const [employeeList, setEmployeeList] = useState<Employee[]>(() => {
    const savedEmployees = localStorage.getItem("employees");

    return savedEmployees ? JSON.parse(savedEmployees) : [];
  });

  const [darkMode, setDarkMode] = useState(false);

  const [editingEmployee, setEditingEmployee] =
    useState<Employee | null>(null);

  // Save employees to localStorage
  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employeeList)
    );
  }, [employeeList]);

  // Add employee
  function addEmployee(newEmployee: Employee) {
    setEmployeeList([...employeeList, newEmployee]);
  }

  // Delete employee
  function deleteEmployee(id: number) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployeeList(
        employeeList.filter(
          (employee) => employee.id !== id
        )
      );
    }
  }

  // Edit employee
  function editEmployee(id: number) {
    const employee = employeeList.find(
      (employee) => employee.id === id
    );

    if (employee) {
      setEditingEmployee(employee);
    }
  }

  // Update employee
  function updateEmployee(updatedEmployee: Employee) {
    setEmployeeList(
      employeeList.map((employee) =>
        employee.id === updatedEmployee.id
          ? updatedEmployee
          : employee
      )
    );

    setEditingEmployee(null);
  }

  // Cancel edit
  function cancelEdit() {
    setEditingEmployee(null);
  }

  // Clear all employees
  function clearAllEmployees() {
    setEmployeeList([]);
  }

  // Sort employees
  function sortEmployees() {
    const sorted = [...employeeList].sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    setEmployeeList(sorted);
  }

  // Dark mode
  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }

  // Role count
  function getRoleCount(role: string) {
    return employeeList.filter(
      (employee) =>
        employee.role.trim().toLowerCase() ===
        role.trim().toLowerCase()
    ).length;
  }

  return (
    <>
      <main
        className={
          darkMode
            ? "container dark-mode"
            : "container"
        }
      >
        <h1>Employee Management System</h1>

        <AddEmployee
          addEmployee={addEmployee}
          editingEmployee={editingEmployee}
          updateEmployee={updateEmployee}
          cancelEdit={cancelEdit}
        />

        <br />

        <button onClick={toggleDarkMode}>
          {darkMode
            ? "☀️ Light Mode"
            : "🌙 Dark Mode"}
        </button>

        <button onClick={sortEmployees}>
          Sort A-Z
        </button>

        <button onClick={clearAllEmployees}>
          Clear All Employees
        </button>

        <p>
          Total Employees: {employeeList.length}
        </p>

        {/* Statistics */}
        <div className="stats">

          <div className="stat-card">
            <h3>Total Employees</h3>
            <p>{employeeList.length}</p>
          </div>

          <div className="stat-card">
            <h3>React Developers</h3>
            <p>{getRoleCount("React Developer")}</p>
          </div>

          <div className="stat-card">
            <h3>Frontend Developers</h3>
            <p>{getRoleCount("Frontend Developer")}</p>
          </div>

          <div className="stat-card">
            <h3>UI/UX Designers</h3>
            <p>{getRoleCount("UI/UX Designer")}</p>
          </div>

          <div className="stat-card">
            <h3>Backend Developers</h3>
            <p>{getRoleCount("Backend Developer")}</p>
          </div>

        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* Role Filter */}
        <select
          value={filterRole}
          onChange={(e) =>
            setFilterRole(e.target.value)
          }
        >
          <option value="All">All Roles</option>

          <option value="React Developer">
            React Developer
          </option>

          <option value="Frontend Developer">
            Frontend Developer
          </option>

          <option value="UI/UX Designer">
            UI/UX Designer
          </option>

          <option value="Backend Developer">
            Backend Developer
          </option>
        </select>

        {/* Employee Cards */}
        <div className="employee-grid">

          {employeeList
            .filter((employee) => {

              const matchesSearch =
                employee.name
                  .toLowerCase()
                  .includes(
                    search.toLowerCase()
                  );

              const matchesRole =
                filterRole === "All" ||
                employee.role
                  .trim()
                  .toLowerCase() ===
                filterRole
                  .trim()
                  .toLowerCase();

              return (
                matchesSearch &&
                matchesRole
              );
            })

            .map((employee) => (

              <EmployeeCard
                key={employee.id}
                id={employee.id}
                name={employee.name}
                role={employee.role}
                email={employee.email}
                deleteEmployee={deleteEmployee}
                editEmployee={editEmployee}
              />

            ))}

        </div>

      </main>
    </>
  );
}

export default App;