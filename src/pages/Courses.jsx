import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Courses = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ code: '', name: '', credits: '', status: 'Active' });
  
  const [courses, setCourses] = useState([
    { id: 'CRS001', code: 'MATH101', name: 'Calculus I', credits: '4', status: 'Active' },
    { id: 'CRS002', code: 'PHY201', name: 'General Physics', credits: '3', status: 'Active' },
    { id: 'CRS003', code: 'LIT102', name: 'Modern Literature', credits: '3', status: 'Inactive' },
  ]);

  const openModal = (course = null) => {
    if (course) {
      setEditingId(course.id);
      setFormData({ code: course.code, name: course.name, credits: course.credits, status: course.status });
    } else {
      setEditingId(null);
      setFormData({ code: '', name: '', credits: '', status: 'Active' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setCourses(courses.map(c => c.id === editingId ? { ...c, ...formData } : c));
    } else {
      setCourses([...courses, { id: `CRS00${courses.length + 1}`, ...formData }]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Courses Management</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} /> Add Course
        </button>
      </div>

      <div className="table-container glass">
        <table className="data-table">
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{course.code}</td>
                <td style={{ fontWeight: 500 }}>{course.name}</td>
                <td>{course.credits}</td>
                <td>
                  <span className={`status-badge status-${course.status.toLowerCase()}`}>
                    {course.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-icon btn-edit" onClick={() => openModal(course)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon btn-delete" onClick={() => handleDelete(course.id)}>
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
              <h2 className="modal-title">{editingId ? 'Edit Course' : 'Add New Course'}</h2>
              <button className="modal-close" onClick={closeModal}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Course Code</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.code}
                  placeholder="e.g. MATH101"
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Course Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Credits</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={formData.credits}
                  onChange={(e) => setFormData({...formData, credits: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select 
                  className="form-select"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Save'} Course</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
