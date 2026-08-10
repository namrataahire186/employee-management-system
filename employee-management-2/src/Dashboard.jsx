// Dashboard.jsx
import React from "react";
import Dashboard from "./Dashboard"; // ✅ correct

function Dashboard() {
  const stats = [
    { title: "Total Employees", value: 120 },
    { title: "Active Employees", value: 95 },
    { title: "Departments", value: 6 },
    { title: "On Leave", value: 10 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management Dashboard</h2>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        {stats.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "20px",
              width: "200px",
              textAlign: "center",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3>{item.title}</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
