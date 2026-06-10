import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Teachers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', subject: '', experience: '', status: 'Active' });
  
  const [teachers, setTeachers] = useState([
    { id: 'TCH001', name: 'Sarah Connor', subject: 'Mathematics', experience: '5 Years', status: 'Active' },
    { id: 'TCH002', name: 'John Doe', subject: 'Physics', experience: '8 Years', status: 'Active' },
    { id: 'TCH003', name: 'Emily Davis', subject: 'Literature', experience: '3 Years', status: 'On Leave' },
  ]);

  const openModal = (teacher = null) => {
    if (teacher) {
      setEditingId(teacher.id);
      setFormData({ name: teacher.name, subject: teacher.subject, experience: teacher.experience, status: teacher.status });
    } else {
      setEditingId(null);
      setFormData({ name: '', subject: '', experience: '', status: 'Active' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setTeachers(teachers.map(t => t.id === editingId ? { ...t, ...formData } : t));
    } else {
      setTeachers([...teachers, { id: `TCH00${teachers.length + 1}`, ...formData }]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setTeachers(teachers.filter(t => t.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Teachers Management</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} /> Add Teacher
        </button>
      </div>

      <div className="table-container glass">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Subject</th>
              <th>Experience</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher.id}>
                <td>{teacher.id}</td>
                <td style={{ fontWeight: 500 }}>{teacher.name}</td>
                <td>{teacher.subject}</td>
                <td>{teacher.experience}</td>
                <td>
                  <span className={`status-badge status-${teacher.status === 'Active' ? 'active' : 'pending'}`}>
                    {teacher.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-icon btn-edit" onClick={() => openModal(teacher)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon btn-delete" onClick={() => handleDelete(teacher.id)}>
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
              <h2 className="modal-title">{editingId ? 'Edit Teacher' : 'Add New Teacher'}</h2>
              <button className="modal-close" onClick={closeModal}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Specialization Subject</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Experience</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.experience}
                  placeholder="e.g. 5 Years"
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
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
                  <option value="On Leave">On Leave</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Save'} Teacher</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teachers;
