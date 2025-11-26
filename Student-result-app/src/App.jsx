import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import { getStudents, deleteStudent } from "./services/studentService";

export default function App() {
  const [students, setStudents] = useState([]);
  const [mode, setMode] = useState("list"); // 'list' | 'add' | 'edit' | 'details'
  const [selected, setSelected] = useState(null); // student object or id

  const handleLoad = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
      alert("Students loaded.");
    } catch (err) {
      alert(err.message || "Failed to load students");
    }
  };

  const handleAdd = () => {
    setSelected(null);
    setMode("add");
  };

  const handleEdit = (student) => {
    setSelected(student);
    setMode("edit");
  };

  const handleDelete = async (id) => {
    try {
      await deleteStudent(id);
      alert('Student deleted. Click "Load Students" to refresh the list.');
    } catch (err) {
      alert(err.message || "Failed to delete student");
    }
  };

  const handleView = (id) => {
    setSelected(id);
    setMode("details");
  };

  const handleCancelForm = () => {
    setMode("list");
  };

  return (
    <div className="app-container">
      <div className="app-card">
        <div className="app-header">
          <h2 className="app-title">Student Result Management System</h2>
          <div className="app-sub">Manage students, sections, and academic results</div>

          <div style={{ marginTop: 12 }} className="tabs">
            <div className={`tab ${mode === "list" ? "active" : ""}`}>Students</div>
            <div className={`tab`}>Sections</div>
            <div className={`tab`}>Results</div>
          </div>
        </div>

        <div className="card-body">
          {mode === "list" && (
            <StudentList
              students={students}
              onLoad={handleLoad}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={handleView}
            />
          )}

          {mode === "add" && (
            <StudentForm mode="add" initialData={{}} onCancel={handleCancelForm} />
          )}

          {mode === "edit" && selected && (
            <StudentForm mode="edit" initialData={selected} onCancel={handleCancelForm} />
          )}

          {mode === "details" && selected && (
            <StudentDetails studentId={selected} onBack={() => setMode("list")} />
          )}
        </div>
      </div>
    </div>
  );
}
