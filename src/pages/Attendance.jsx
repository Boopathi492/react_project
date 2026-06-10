import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Attendance = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ date: '', className: '', totalStudents: '', present: '' });
  
  const [records, setRecords] = useState([
    { id: 'ATT001', date: '2023-10-25', className: '10th Grade - Section A', totalStudents: 30, present: 28 },
    { id: 'ATT002', date: '2023-10-25', className: '11th Grade - Section B', totalStudents: 25, present: 25 },
    { id: 'ATT003', date: '2023-10-24', className: '10th Grade - Section A', totalStudents: 30, present: 29 },
  ]);

  const openModal = (record = null) => {
    if (record) {
      setEditingId(record.id);
      setFormData({ date: record.date, className: record.className, totalStudents: record.totalStudents, present: record.present });
    } else {
      setEditingId(null);
      setFormData({ date: new Date().toISOString().split('T')[0], className: '', totalStudents: '', present: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setRecords(records.map(r => r.id === editingId ? { ...r, ...formData } : r));
    } else {
      setRecords([...records, { id: `ATT00${records.length + 1}`, ...formData }]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setRecords(records.filter(r => r.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Attendance Records</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} /> Mark Attendance
        </button>
      </div>

      <div className="table-container glass">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Class</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Percentage</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => {
              const absent = record.totalStudents - record.present;
              const percentage = Math.round((record.present / record.totalStudents) * 100) || 0;
              return (
                <tr key={record.id}>
                  <td>{record.date}</td>
                  <td style={{ fontWeight: 500 }}>{record.className}</td>
                  <td style={{ color: 'var(--success)' }}>{record.present}</td>
                  <td style={{ color: 'var(--danger)' }}>{absent}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '100px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${percentage}%`, height: '100%', background: percentage > 80 ? 'var(--success)' : 'var(--warning)' }}></div>
                      </div>
                      <span>{percentage}%</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-icon btn-edit" onClick={() => openModal(record)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="btn-icon btn-delete" onClick={() => handleDelete(record.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">{editingId ? 'Edit Record' : 'New Attendance Record'}</h2>
              <button className="modal-close" onClick={closeModal}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input 
                  type="date" 
                  className="form-input" 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Class</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.className}
                  placeholder="e.g. 10th Grade"
                  onChange={(e) => setFormData({...formData, className: e.target.value})}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Total Students</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={formData.totalStudents}
                    onChange={(e) => setFormData({...formData, totalStudents: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Present</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={formData.present}
                    onChange={(e) => setFormData({...formData, present: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Save'} Record</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
