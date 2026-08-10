
import "../css/EmployeeCard.css";

type EmployeeCardProps = {
  id: number;
  name: string;
  role: string;
  email: string;
  deleteEmployee: (id: number) => void;
  editEmployee: (id: number) => void;
};

function EmployeeCard({
  id,
  name,
  role,
  email,
  deleteEmployee,
  editEmployee,
}: EmployeeCardProps) {
  return (
    <div className="employee-card">
      <h2>{name}</h2>
      <p>{role}</p>
      <p>{email}</p>

      <button onClick={() => editEmployee(id)}>
        Edit
      </button>

      <button onClick={() => deleteEmployee(id)}>
        Delete
      </button>
    </div>
  );
}

export default EmployeeCard;

