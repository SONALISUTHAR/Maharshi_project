import React from 'react';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import toast from 'react-hot-toast'; 

const AddressModal = ({ 
  show, 
  onHide, 
  formData, 
  handleChange, 
  onSave 
}) => {
  const addressFields = [
    { label: "Area 1", name: "area1" },
    { label: "Area 2", name: "area2" },
    { label: "Pincode", name: "pincode" },
    { label: "City", name: "city" },
    { label: "State", name: "state" },
    { label: "Country", name: "country" },
  ];

  const handleSave = async () => {
    try {
      const result = await onSave(); 
      toast.success("Address saved successfully!");
      onHide();
    } catch (error) {
      toast.error("Failed to save address.");
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add Address</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form className="row g-3">
          {addressFields.map(({ label, name }) => (
            <div className="col-md-6" key={name}>
              <label className="form-label">{label}</label>
              <input
                type="text"
                name={name}
                className="form-control"
                value={formData[name] || ''}
                onChange={handleChange}
              />
            </div>  
          ))}
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Address
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AddressModal;
