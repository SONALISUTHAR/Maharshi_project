import React, { useState, useEffect } from 'react';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import toast from 'react-hot-toast';

const FamilyHistoryModal = ({ 
  show, 
  onHide,
  onSave,
  getAPI, 
  Get, 
  Post
}) => {
  const [familyHistoryData, setFamilyHistoryData] = useState({
    member: "", 
    disease: [],
    notes: ""
  });

  const [diseaseInput, setDiseaseInput] = useState("");
  const [diseases, setDiseases] = useState([]);
  const [searchingDiseases, setSearchingDiseases] = useState(false);

  useEffect(() => {
    if (!show) {
      setFamilyHistoryData({ member: "", disease: [], notes: "" });
      setDiseaseInput("");
      setDiseases([]);
    }
  }, [show]);

  useEffect(() => {
    const delaySearch = setTimeout(() => {
      const fetchDiseases = async () => {
        if (!diseaseInput.trim()) {
          setDiseases([]);
          return;
        }

        setSearchingDiseases(true);
        try {
          const apiUrl = `${getAPI("disease")}?search=${encodeURIComponent(diseaseInput.trim())}`;
          const res = await fetch(apiUrl);
          const response = await res.json();
          const results = response.results || response;
          setDiseases(Array.isArray(results) ? results : []);
        } catch (error) {
          console.error("Error fetching diseases:", error);
          setDiseases([]);
        } finally {
          setSearchingDiseases(false);
        }
      };

      fetchDiseases();
    }, 300);

    return () => clearTimeout(delaySearch);
  }, [diseaseInput, getAPI]);

  const addDisease = (disease) => {
    if (familyHistoryData.disease.some(d => d.id === disease.id)) {
      toast("Disease already added.", { icon: '⚠️' });
      return;
    }

    setFamilyHistoryData(prev => ({
      ...prev,
      disease: [...prev.disease, disease],
    }));

    setDiseaseInput("");
    setDiseases([]);
  };

  const handleRemoveDisease = (index) => {
    setFamilyHistoryData(prev => ({
      ...prev,
      disease: prev.disease.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async () => {
    const trimmedMember = familyHistoryData.member?.trim() || "";
    const trimmedNotes = familyHistoryData.notes?.trim() || "";
    const diseasesArray = Array.isArray(familyHistoryData.disease) ? familyHistoryData.disease : [];
  
    if (!trimmedMember) {
      toast("Please enter a family member.", { icon: 'ℹ️' });
      return;
    }
  
    if (diseasesArray.length === 0) {
      toast("Please add at least one disease.", { icon: 'ℹ️' });
      return;
    }
  
    try {
      const payload = {
        member: trimmedMember,
        disease: diseasesArray.map(d => d.id),
        notes: trimmedNotes
      };
  
      const savedData = await Post("familyHistory", payload);
      
      console.log("Family history API response:", savedData); // Debug log
  
      // Get the family history ID from the response
      // The ID is in savedData.data.id based on your axios response structure
      const familyHistoryId = savedData.data?.id || savedData.data?.uuid || savedData.id || savedData.uuid;
      
      console.log("Extracted family history ID:", familyHistoryId); // Debug log
      
      const savedDiseaseTitles = Array.isArray(savedData?.disease_title) && savedData.disease_title.length > 0
        ? savedData.disease_title.join(", ")
        : diseasesArray.map(d => d.title).join(", ");
  
      const historyText = `${trimmedMember}: ${savedDiseaseTitles}`;
  
      // Pass the family history ID instead of disease UUIDs
      onSave(familyHistoryId, diseasesArray, trimmedNotes, historyText);
      toast.success("Family history saved successfully.");
  
      // Clear form state
      setFamilyHistoryData({ member: "", disease: [], notes: "" });
      setDiseaseInput("");
      setDiseases([]);
  
    } catch (error) {
      console.error("Error saving family history:", error);
      toast.error("Error saving family history: " + (error.message || "Unknown error"));
    }
  };
  

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add Family History</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form className="row g-3">
          <div className="col-12">
            <label className="form-label">Family Member</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter family member name"
              value={familyHistoryData.member}
              onChange={(e) => setFamilyHistoryData(prev => ({
                ...prev,
                member: e.target.value
              }))}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label">Disease</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search and add disease"
              value={diseaseInput}
              onChange={(e) => setDiseaseInput(e.target.value)}
              disabled={searchingDiseases}
            />
          </div>

          {diseaseInput.trim() && (
            <div className="col-12 mt-2">
              <ul className="list-group">
                {searchingDiseases ? (
                  <li className="list-group-item">Loading...</li>
                ) : diseases.length === 0 ? (
                  <li className="list-group-item">No diseases found</li>
                ) : (
                  diseases.map((disease) => (
                    <li
                      key={disease.id}
                      className="list-group-item list-group-item-action"
                      onClick={() => addDisease(disease)}
                      style={{ cursor: "pointer" }}
                    >
                      {disease.title}
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}

          <div className="col-12 mt-2">
            <label className="form-label">Added Diseases:</label>
            <div>
              {familyHistoryData.disease.length === 0 ? (
                <p className="text-muted">No diseases added yet</p>
              ) : (
                familyHistoryData.disease.map((d, index) => (
                  <span
                    key={index}
                    className="badge bg-primary me-2 mb-2"
                    style={{ cursor: "pointer", fontSize: "0.9rem", padding: "0.4rem" }}
                    onClick={() => handleRemoveDisease(index)}
                  >
                    {d.title} ✖
                  </span>
                ))
              )}
            </div>
          </div>

          <div className="col-12">
            <label className="form-label">Notes</label>
            <textarea
              className="form-control"
              rows="3"
              value={familyHistoryData.notes}
              onChange={(e) => setFamilyHistoryData(prev => ({
                ...prev,
                notes: e.target.value
              }))}
              placeholder="Additional notes..."
            />
          </div>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Family History
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default FamilyHistoryModal;