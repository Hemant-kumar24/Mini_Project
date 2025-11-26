import React, { useState } from "react";
import { createStudent, updateStudent } from "../services/studentService";

export default function StudentForm({ mode = "add", initialData = {}, onCancel }) {
  const [name, setName] = useState(initialData.name || "");
  const [section, setSection] = useState(initialData.section || "");
  const [marks, setMarks] = useState(initialData.marks ?? "");
  const [grade, setGrade] = useState(initialData.grade || "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: name.trim(),
      section: section.trim(),
      marks: Number(marks),
      grade: grade.trim(),
    };

    try {
      setSaving(true);
      if (mode === "add") {
        await createStudent(payload);
        alert('Student added. Click "Load Students" to refresh.');
      } else {
        await updateStudent(initialData.id, payload);
        alert('Student updated. Click "Load Students" to refresh.');
      }
      onCancel();
    } catch (err) {
      alert(err.message || "Error saving student");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal" style={{ boxShadow: "none", background: "transparent", padding: 0 }}>
      {/* inner white card to mimic centered modal look while staying inside page card */}
      <div style={{ background: "#fff", borderRadius: 10, padding: 18 }}>
        <div className="modal-header">
          <div className="modal-title">{mode === "add" ? "Add New Student" : "Edit Student"}</div>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Section</label>
            <input className="input" value={section} onChange={(e) => setSection(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Marks</label>
            <input className="input" type="number" value={marks} onChange={(e) => setMarks(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Grade</label>
            <input className="input" value={grade} onChange={(e) => setGrade(e.target.value)} required />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : mode === "add" ? "Create" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
