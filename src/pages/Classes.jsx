import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Classes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', room: '', teacher: '', capacity: '' });
  
  const [classes, setClasses] = useState([
    { id: 'CLS001', name: '10th Grade - Section A', room: 'Room 101', teacher: 'Sarah Connor', capacity: '30' },
    { id: 'CLS002', name: '11th Grade - Section B', room: 'Room 205', teacher: 'John Doe', capacity: '25' },
    { id: 'CLS003', name: '9th Grade - Section A', room: 'Room 102', teacher: 'Emily Davis', capacity: '28' },
  ]);

  const openModal = (cls = null) => {
    if (cls) {
      setEditingId(cls.id);
      setFormData({ name: cls.name, room: cls.room, teacher: cls.teacher, capacity: cls.capacity });
    } else {
      setEditingId(null);
      setFormData({ name: '', room: '', teacher: '', capacity: '' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setClasses(classes.map(c => c.id === editingId ? { ...c, ...formData } : c));
    } else {
      setClasses([...classes, { id: `CLS00${classes.length + 1}`, ...formData }]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setClasses(classes.filter(c => c.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Classes Management</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} /> Add Class
        </button>
      </div>

      <div className="table-container glass">
        <table className="data-table">
          <thead>
            <tr>
              <th>Class Name</th>
              <th>Room</th>
              <th>Class Teacher</th>
              <th>Capacity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls.id}>
                <td style={{ fontWeight: 500 }}>{cls.name}</td>
                <td>{cls.room}</td>
                <td>{cls.teacher}</td>
                <td>{cls.capacity} Students</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-icon btn-edit" onClick={() => openModal(cls)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn-icon btn-delete" onClick={() => handleDelete(cls.id)}>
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
              <h2 className="modal-title">{editingId ? 'Edit Class' : 'Add New Class'}</h2>
              <button className="modal-close" onClick={closeModal}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Class Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.name}
                  placeholder="e.g. 10th Grade - Section A"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Room Number</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.room}
                  onChange={(e) => setFormData({...formData, room: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Class Teacher</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.teacher}
                  onChange={(e) => setFormData({...formData, teacher: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Capacity</label>
                <input 
                  type="number" 
                  className="form-input" 
                  value={formData.capacity}
                  onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Save'} Class</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Classes;
