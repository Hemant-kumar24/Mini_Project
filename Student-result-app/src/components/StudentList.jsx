import React from "react";

export default function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
  return (
    <div>
      <div className="controls">
        <div className="left">
          <h3>Student Management</h3>
        </div>

        <div className="right">
          <button className="btn btn-outline" onClick={onLoad}>Load Students</button>
          <button className="btn btn-primary" onClick={onAdd}>Add New Student</button>
        </div>
      </div>

      <div className="table-wrap">
        {students && students.length > 0 ? (
          <table className="table" role="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th style={{ width: 160, textAlign: "center" }}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.section}</td>
                  <td>{s.marks}</td>
                  <td>{s.grade}</td>
                  <td style={{ textAlign: "center" }}>
                    <button className="action-btn action-edit" onClick={() => onEdit(s)}>Edit</button>{" "}
                    <button
                      className="action-btn action-delete"
                      onClick={() => {
                        if (window.confirm("Delete this student?")) onDelete(s.id);
                      }}
                    >
                      Delete
                    </button>{" "}
                    <button className="btn btn-outline" onClick={() => onView(s.id)}>View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            No students found. Click <strong>Load Students</strong> to get started.
          </div>
        )}
      </div>
    </div>
  );
}
