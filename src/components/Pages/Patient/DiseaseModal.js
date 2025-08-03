import React, { useState, useEffect } from 'react';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import toast from 'react-hot-toast'; 

const DiseaseModal = ({ 
  show, 
  onHide, 
  onSave,
  Post,
  Get,
  getAPI
}) => {
  const [title, setTitle] = useState("");
  const [diseases, setDiseases] = useState([]);
  const [searchingDiseases, setSearchingDiseases] = useState(false);
  const [selectedDiseases, setSelectedDiseases] = useState([]);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      const fetchDiseases = async () => {
        if (!title.trim()) {
          setDiseases([]);
          return;
        }

        setSearchingDiseases(true);
        try {
          const apiUrl = `${getAPI("disease")}?search=${encodeURIComponent(title)}`;
          const res = await fetch(apiUrl);
          const response = await res.json();

          const data = response.results || response;
          setDiseases(Array.isArray(data) ? data : []);
        } catch (error) {
          console.error("Error fetching diseases:", error.response?.data || error);
          setDiseases([]);
        } finally {
          setSearchingDiseases(false);
        }
      };

      fetchDiseases();
    }, 300); 

    return () => clearTimeout(delayDebounce);
  }, [title, getAPI]);

  const handleInputChange = (e) => {
    setTitle(e.target.value);
  };

  const handleAddNewDisease = async () => {
    const diseaseToSave = title.trim();

    if (!diseaseToSave) {
      toast("Please enter a disease name.", { icon: 'ℹ️' });
      return;
    }

    if (selectedDiseases.some(d => d.title.toLowerCase() === diseaseToSave.toLowerCase())) {
      toast("Disease already selected!", { icon: '⚠️' });
      return;
    }

    try {
      const requestData = { title: diseaseToSave, name: diseaseToSave };
      const response = await Post('disease', requestData);

      if (response && (response.status === 201 || response.status === 200 || response.id)) {
        const newDisease = {
          id: response.id || Date.now(), 
          title: diseaseToSave
        };

        setSelectedDiseases(prev => [...prev, newDisease]);
        toast.success("Disease added successfully!");
        setTitle("");
        setDiseases([]);
      } else {
        toast.error("Failed to save disease. Please try again.");
      }
    } catch (error) {
      console.error("Error saving disease:", error.response?.data || error);

      if (error.response?.status === 409 || error.response?.status === 400) {
        toast.error("Disease already exists!");
      } else {
        toast.error("An error occurred while saving the disease.");
      }
    }
  };

  const selectExistingDisease = (disease) => {

    if (selectedDiseases.some(d => d.id === disease.id)) {
      toast("Disease already selected!", { icon: '⚠️' });
      return;
    }

    setSelectedDiseases(prev => [...prev, disease]);
    toast.success("Disease selected!");
    setTitle("");
    setDiseases([]);
  };

  const removeSelectedDisease = (indexToRemove) => {
    setSelectedDiseases(prev => prev.filter((_, index) => index !== indexToRemove));
    toast.success("Disease removed!");
  };

  const handleSaveAll = () => {
    if (selectedDiseases.length === 0) {
      toast("Please select at least one disease.", { icon: 'ℹ️' });
      return;
    }

    onSave(selectedDiseases);
    onHide();
  };

  useEffect(() => {
    if (show) {

      setSelectedDiseases([]);
      setTitle("");
      setDiseases([]);
    }
  }, [show]);

  const isExistingDisease = diseases.some(d => d.title.toLowerCase() === title.toLowerCase());

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add Past History</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form>
          <div className="mb-3">
            <label className="form-label">Title / Search Disease</label>
            <div className="d-flex">
              <input
                type="text"
                className="form-control"
                value={title}
                onChange={handleInputChange}
                placeholder="Type to search or add new disease"
              />
              {title && !isExistingDisease && (
                <button
                  type="button"
                  className="btn btn-primary ms-2"
                  onClick={handleAddNewDisease}
                >
                  Add New
                </button>
              )}
            </div>
          </div>

          {title.trim() && (
            <div className="mb-3">
              {searchingDiseases ? (
                <div className="list-group-item">Searching...</div>
              ) : diseases.length > 0 ? (
                <div className="list-group">
                  <div className="text-muted small mb-2">Search Results:</div>
                  {diseases.map((disease, index) => (
                    <button
                      type="button"
                      key={disease.id || index}
                      className="list-group-item list-group-item-action"
                      onClick={() => selectExistingDisease(disease)}
                    >
                      {disease.title}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-muted">No existing diseases found. You can add "{title}" as a new disease.</div>
              )}
            </div>
          )}

          {selectedDiseases.length > 0 && (
            <div className="mb-3">
              <label className="form-label">Selected Diseases:</label>
              <div>
                {selectedDiseases.map((disease, index) => (
                  <span
                    key={index}
                    className="badge bg-primary me-2 mb-2"
                    style={{ cursor: "pointer", fontSize: "0.9rem", padding: "0.4rem" }}
                    onClick={() => removeSelectedDisease(index)}
                  >
                    {disease.title} ✖
                  </span>
                ))}
              </div>
              {}
            </div>
          )}
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
        <Button 
          variant="primary" 
          onClick={handleSaveAll}
          disabled={selectedDiseases.length === 0}
        >
          Save Selected Diseases ({selectedDiseases.length})
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default DiseaseModal;