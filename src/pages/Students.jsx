import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    full_name: '',
    grade_class: '',
    email: '',
    status: 'Active'
  });

  // ✅ Page load-ல students fetch பண்ணு
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch('http://localhost:5000/getstudents');
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const openModal = (student = null) => {
    if (student) {
      setEditingId(student.id);
      setFormData({
        full_name: student.full_name,
        grade_class: student.grade_class,
        email: student.email,
        status: student.status
      });
    } else {
      setEditingId(null);
      setFormData({ full_name: '', grade_class: '', email: '', status: 'Active' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  // ✅ Add & Edit — backend API call
 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    if (editingId) {
      await fetch(`http://localhost:5000/putstudents/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
    } else {
      // ✅ இது POST — Add Student
      await fetch('http://localhost:5000/poststudents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
    }
    fetchStudents();
    closeModal();
  } catch (err) {
    console.error('Submit error:', err);
  }
};
  // ✅ Delete — backend API call
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/students/${id}`, {
        method: 'DELETE'
      });
      fetchStudents(); // ✅ Table refresh
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Students Management</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} /> Add Student
        </button>
      </div>

      <div className="table-container glass">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Grade</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td style={{ fontWeight: 500 }}>{student.full_name}</td>
                <td>{student.grade_class}</td>
                <td>{student.email}</td>
                <td>
                  <span className={`status-badge status-${student.status.toLowerCase()}`}>
                    {student.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-icon btn-edit" onClick={() => openModal(student)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon btn-delete" onClick={() => handleDelete(student.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">{editingId ? 'Edit Student' : 'Add New Student'}</h2>
              <button className="modal-close" onClick={closeModal}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Grade/Class</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.grade_class}
                  onChange={(e) => setFormData({ ...formData, grade_class: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Save'} Student
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;