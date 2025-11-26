import React, { useEffect, useState } from "react";
import { getStudent } from "../services/studentService";

export default function StudentDetails({ studentId, onBack }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await getStudent(studentId);
        if (mounted) setStudent(data);
      } catch (err) {
        setError(err.message || "Failed to load");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    if (studentId) load();
    return () => (mounted = false);
  }, [studentId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <div><p>Error: {error}</p><button className="btn btn-outline" onClick={onBack}>Back</button></div>;
  if (!student) return <div><p>No student selected.</p><button className="btn btn-outline" onClick={onBack}>Back</button></div>;

  return (
    <div style={{ maxWidth: 560 }}>
      <div style={{ marginBottom: 12 }}>
        <h3 style={{ margin: 0 }}>{student.name}</h3>
        <div style={{ color: "var(--muted)", marginTop: 6 }}>{student.section}</div>
      </div>

      <div style={{ background: "#fff", padding: 14, borderRadius: 8, boxShadow: "0 6px 20px rgba(2,6,23,0.06)" }}>
        <p><strong>Marks:</strong> {student.marks}</p>
        <p><strong>Grade:</strong> {student.grade}</p>
        <p><strong>ID:</strong> {student.id}</p>
        <div style={{ marginTop: 10, display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button className="btn btn-outline" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
}
