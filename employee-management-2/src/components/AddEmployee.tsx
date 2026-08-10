import { useEffect, useState } from "react";

type Employee = {
  id: number;
  name: string;
  role: string;
  email: string;
};

type AddEmployeeProps = {
  addEmployee: (employee: Employee) => void;
  editingEmployee: Employee | null;
  updateEmployee: (employee: Employee) => void;
  cancelEdit: () => void;
};

function AddEmployee({
  addEmployee,
  editingEmployee,
  updateEmployee,
  cancelEdit,
}: AddEmployeeProps) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editingEmployee) {
      setName(editingEmployee.name);
      setRole(editingEmployee.role);
      setEmail(editingEmployee.email);
    }
  }, [editingEmployee]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name || !role || !email) {
      alert("Please fill all fields");
      return;
    }

    if (editingEmployee) {
      updateEmployee({
        id: editingEmployee.id,
        name,
        role,
        email,
      });
    } else {
      addEmployee({
        id: Date.now(),
        name,
        role,
        email,
      });
    }

    setName("");
    setRole("");
    setEmail("");
  }

  function handleCancel() {
    setName("");
    setRole("");
    setEmail("");
    cancelEdit();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
  value={role}
  onChange={(e) => setRole(e.target.value)}
>
  <option value="">Select Role</option>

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

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">
        {editingEmployee ? "Update Employee" : "Add Employee"}
      </button>

      {editingEmployee && (
        <button type="button" onClick={handleCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default AddEmployee;