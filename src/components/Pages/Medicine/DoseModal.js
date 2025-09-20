import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

const DoseModal = ({ show, onHide, onSave }) => {
  const [doseData, setDoseData] = useState({
    doseTitle: '',
    dosePerDay: ''
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDoseData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!doseData.dosePerDay) {
      setError('Dose per day is required');
      return;
    }

    onSave(doseData);
    handleClose();
  };

  const handleClose = () => {
    setDoseData({
      doseTitle: '',
      dosePerDay: ''
    });
    setError(null);
    onHide();
  };

  // Predefined dose options for quick selection
  const predefinedDoses = [
    { title: 'Once Daily', value: '1' },
    { title: 'Twice Daily', value: '2' },
    { title: 'Three Times Daily', value: '3' },
    { title: 'Four Times Daily', value: '4' },
    { title: 'As Needed', value: '0' },
  ];

  const handlePredefinedDoseSelect = (dose) => {
    setDoseData({
      doseTitle: dose.title,
      dosePerDay: dose.value
    });
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Set Dose Per Day</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form className="row g-3">
          <div className="col-md-12">
            <label className="form-label">Dose Title</label>
            <input
              type="text"
              name="doseTitle"
              className="form-control"
              placeholder="Enter dose title (e.g., 'Twice Daily')"
              value={doseData.doseTitle}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-12">
            <label className="form-label">Dose Per Day</label>
            <input
              type="number"
              name="dosePerDay"
              className="form-control"
              placeholder="Enter number of doses per day"
              value={doseData.dosePerDay}
              onChange={handleChange}
              min="0"
              required
            />
          </div>
        </form>

        {/* Quick Selection Options */}
        <div className="mt-3">
          <h6>Quick Selection</h6>
          <div className="row g-2">
            {predefinedDoses.map((dose, index) => (
              <div key={index} className="col-md-6">
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm w-100"
                  onClick={() => handlePredefinedDoseSelect(dose)}
                >
                  {dose.title}
                  <br />
                  <small>({dose.value} {dose.value === '1' ? 'dose' : 'doses'}/day)</small>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Current Selection Display */}
        {(doseData.doseTitle || doseData.dosePerDay) && (
          <div className="mt-3 p-2 bg-light rounded">
            <strong>Current Selection:</strong>
            <div>
              {doseData.doseTitle && <span>Title: {doseData.doseTitle}</span>}
              {doseData.doseTitle && doseData.dosePerDay && <br />}
              {doseData.dosePerDay && <span>Doses per day: {doseData.dosePerDay}</span>}
            </div>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Dose
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DoseModal;