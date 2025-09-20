import React, { useState, useEffect } from 'react';
import Modal from "react-bootstrap/Modal";
import toast from 'react-hot-toast';

const DiagnosisModal = ({ show, onHide, onSave, Post, Get }) => {
  const [title, setTitle] = useState('');
  const [diagnoses, setDiagnoses] = useState([]);
  const [searching, setSearching] = useState(false);
  const [diagnosisList, setDiagnosisList] = useState([]);

  const fetchDiagnoses = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setDiagnoses([]);
      setDiagnosisList([]);
      return;
    }

    setSearching(true);
    try {
      const response = await Get("diagnosis", { search: searchTerm });
      const data = response.results || response;
      setDiagnoses(data);
      setDiagnosisList(data.map(d => d.title));
    } catch (error) {
      console.error("Error fetching diagnosis:", error);
      setDiagnoses([]);
      setDiagnosisList([]);
    } finally {
      setSearching(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setTitle(value);
    fetchDiagnoses(value);
  };

  const handleSave = async () => {
    const trimmed = title.trim();
    if (!trimmed) {
      toast.error("Please enter a diagnosis.");
      return;
    }

    try {
      const res = await Post("diagnosis", { title: trimmed });
      if (res.status === 201 || res.status === 200) {
        toast.success("Diagnosis saved.");
        // Pass the entire response object which should include the ID
        const newDiagnosis = res.data || res;
        onSave(newDiagnosis);
      } else {
        toast.error("Failed to save diagnosis.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error while saving diagnosis.");
    }
  };

  const handleSelect = (item) => {
    // Pass the entire diagnosis object (which includes id and title)
    onSave(item);
  };

  useEffect(() => {
    if (!show) {
      setTitle('');
      setDiagnoses([]);
      setDiagnosisList([]);
    }
  }, [show]);

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add Diagnosis</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <input
          className="form-control"
          placeholder="Search or add diagnosis"
          value={title}
          onChange={handleInputChange}
        />
        {!searching && title && !diagnosisList.includes(title) && (
          <div className="mt-3">
            <button className="btn btn-success" onClick={handleSave}>Add </button>
          </div>
        )}
        {searching && <div className="mt-2 text-muted">Searching...</div>}
        {!searching && diagnoses.length > 0 && (
          <div className="list-group mt-2">
            <div className="text-muted small mb-2">Select existing diagnosis:</div>
            {diagnoses.map((d, i) => (
              <div 
                key={i} 
                className="list-group-item list-group-item-action" 
                onClick={() => handleSelect(d)}
                style={{ cursor: 'pointer' }}
              >
                {d.title}
              </div>
            ))}
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default DiagnosisModal;