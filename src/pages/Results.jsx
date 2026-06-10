import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Results = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ studentName: '', examName: '', subject: '', score: '', maxScore: '' });
  
  const [results, setResults] = useState([
    { id: 'RES001', studentName: 'Alice Johnson', examName: 'Mid-Term 2023', subject: 'Mathematics', score: 85, maxScore: 100 },
    { id: 'RES002', studentName: 'Bob Smith', examName: 'Mid-Term 2023', subject: 'Physics', score: 72, maxScore: 100 },
    { id: 'RES003', studentName: 'Charlie Brown', examName: 'Mid-Term 2023', subject: 'Literature', score: 91, maxScore: 100 },
  ]);

  const openModal = (result = null) => {
    if (result) {
      setEditingId(result.id);
      setFormData({ studentName: result.studentName, examName: result.examName, subject: result.subject, score: result.score, maxScore: result.maxScore });
    } else {
      setEditingId(null);
      setFormData({ studentName: '', examName: 'Mid-Term 2023', subject: '', score: '', maxScore: '100' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      setResults(results.map(r => r.id === editingId ? { ...r, ...formData } : r));
    } else {
      setResults([...results, { id: `RES00${results.length + 1}`, ...formData }]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    setResults(results.filter(r => r.id !== id));
  };

  const getGrade = (score, max) => {
    const p = (score / max) * 100;
    if (p >= 90) return { letter: 'A', color: 'var(--success)' };
    if (p >= 80) return { letter: 'B', color: 'var(--success)' };
    if (p >= 70) return { letter: 'C', color: 'var(--warning)' };
    if (p >= 60) return { letter: 'D', color: 'var(--warning)' };
    return { letter: 'F', color: 'var(--danger)' };
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Results & Grades</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          <Plus size={18} /> Add Result
        </button>
      </div>

      <div className="table-container glass">
        <table className="data-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Exam Name</th>
              <th>Subject</th>
              <th>Score</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => {
              const grade = getGrade(result.score, result.maxScore);
              return (
                <tr key={result.id}>
                  <td style={{ fontWeight: 500 }}>{result.studentName}</td>
                  <td>{result.examName}</td>
                  <td>{result.subject}</td>
                  <td>{result.score} / {result.maxScore}</td>
                  <td>
                    <span className="status-badge" style={{ background: `${grade.color}33`, color: grade.color, fontSize: '0.875rem' }}>
                      {grade.letter}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn-icon btn-edit" onClick={() => openModal(result)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="btn-icon btn-delete" onClick={() => handleDelete(result.id)}>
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
              <h2 className="modal-title">{editingId ? 'Edit Result' : 'Add New Result'}</h2>
              <button className="modal-close" onClick={closeModal}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Student Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.studentName}
                  onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Exam Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.examName}
                  onChange={(e) => setFormData({...formData, examName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Score Achieved</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={formData.score}
                    onChange={(e) => setFormData({...formData, score: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Maximum Score</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={formData.maxScore}
                    onChange={(e) => setFormData({...formData, maxScore: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Save'} Result</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
