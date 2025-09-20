import { useEffect, useState } from 'react';
import usePatientForm from './usePatientForm';
import AddressModal from './AddressModal';
import FamilyHistoryModal from './FamilyHistoryModal';
import DiseaseModal from './DiseaseModal';
import Table from "../../ReusebleTable/Table";
import toast from 'react-hot-toast';
import {
  Building2,
  FileText,
  Wallet,
  UserRound,
  StickyNote,
  Globe,
  getAPI,
  Post,
  CalendarClock, User, Phone, CalendarDays, MapPin, HeartPulse, BookOpen, Home, FileSignature
} from 'lucide-react';
import '../Opd/MedicinePrescriptionForm.css'
const PatientForm = () => {
  const {
    formData,
    setFormData,
    showData,
    showModal,
    setShowModal,
    showFamilyHistoryModal,
    setShowFamilyHistoryModal,
    showDiseaseModal,
    setShowDiseaseModal,
    handleChange,
    toggleModal,
    fetchPatientData,
    updateAddress,
    updateFamilyHistory,
    updatePastHistory,
    handleSubmit,
    Post,
    Get,
    getAPI
  } = usePatientForm();
  const [pastHistoryTitles, setPastHistoryTitles] = useState([]);
  const [familyHistoryTitles, setFamilyHistoryTitles] = useState([]);
  const columns = [
    { field: "name", header: "Patient Name" },
    { field: "contact_no", header: "Contact No" },
    { field: "case_city", header: "Case City" },
    { field: "case_no", header: "Case No" },
    { field: "address_area1", header: "Address" },
    { field: "reference_name", header: "Reference No" },
  ];

  useEffect(() => {
    if (formData.date_of_birth) {
      const birthDate = new Date(formData.date_of_birth);
      const today = new Date();

      let years = today.getFullYear() - birthDate.getFullYear();
      let months = today.getMonth() - birthDate.getMonth();
      let days = today.getDate() - birthDate.getDate();

      if (days < 0) {
        months--;
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      let ageString = '';
      if (years > 0) {
        ageString += `${years} year${years > 1 ? 's' : ''}`;
        if (months > 0) {
          ageString += `, ${months} month${months > 1 ? 's' : ''}`;
        }
      } else if (months > 0) {
        ageString = `${months} month${months > 1 ? 's' : ''}`;
      } else {
        ageString = 'Less than a month';
      }

      setFormData(prev => ({
        ...prev,
        age: ageString
      }));
    }
  }, [formData.date_of_birth]);


  const handleAddressModalSave = async (selectedAddress) => {
    try {
      if (!selectedAddress || !selectedAddress.id) {
        toast.error("No address selected.");
        return;
      }

      const fullAddress = `${selectedAddress.area1}, ${selectedAddress.area2 ? selectedAddress.area2 + ", " : ""}${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country} - ${selectedAddress.pincode}`;

      updateAddress(selectedAddress.id, fullAddress); // update in formData
      setShowModal(false);
    } catch (error) {
      console.error("Error saving address:", error);
      toast.error("Error while saving selected address.");
    }
  };

  // Update this function in PatientForm.js

  const handleFamilyHistoryModalSave = (familyHistoryId, diseaseObjs, notes, historyText) => {
    console.log("handleFamilyHistoryModalSave called with:", {
      familyHistoryId,
      diseaseObjs,
      notes,
      historyText
    }); // Debug log

    setFamilyHistoryTitles(diseaseObjs.map(d => d.title)); // For display only
    updateFamilyHistory(familyHistoryId); // Set family history ID in formData
    setShowFamilyHistoryModal(false);

    console.log("Family history updated, closing modal"); // Debug log
  };

  // const handleFamilyHistoryModalSave = (diseaseUUIDs, diseaseObjs, notes) => {
  //   setFamilyHistoryTitles(diseaseObjs.map(d => d.title)); // For display only
  //   updateFamilyHistory(diseaseUUIDs); // Set array of UUIDs in formData
  //   setShowFamilyHistoryModal(false);
  // };

  // const handleDiseaseModalSave = (selectedDiseases) => {
  //   const diseaseTitles = selectedDiseases.map(d => d.title).join(', ');
  //   updatePastHistory(diseaseTitles); 
  //   setShowDiseaseModal(false);
  // };

  // const handleDiseaseModalSave = (selectedDiseases) => {
  //   // Get array of disease UUIDs
  //   const diseaseUUIDs = selectedDiseases.map(d => d.id || d);
  //   updatePastHistory(diseaseUUIDs); // Pass array
  //   setShowDiseaseModal(false);
  // };

  // In PatientForm, keep a separate state for pastHistoryTitles


  const handleDiseaseModalSave = (selectedDiseases) => {
    const diseaseUUIDs = selectedDiseases.map(d => d.id || d);
    setPastHistoryTitles(selectedDiseases.map(d => d.title)); // Store titles for display
    updatePastHistory(diseaseUUIDs);
    setShowDiseaseModal(false);
  };


  return (
    <div className="container mt-5">
      <div className="form-main max-width">
        <div className="card">
          <header className="card-header">
            <h1>
              <User className="icon" size={36} />
              Patient Information Form
            </h1>
          </header>

          <div className="card-body">
            <form onSubmit={handleSubmit} className="grid-3">
              <div>
                <label className="form-label">
                  <User size={30} className="icon-small" /> Name
                </label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} placeholder="Enter full name" required />
              </div>

              <div>
                <label className="form-label">
                  <FileSignature size={30} className="icon-small" /> Gender
                </label>
                <select name="gender" className="form-select" value={formData.gender} onChange={handleChange} required>
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="form-label">
                  <Phone size={30} className="icon-small" /> Contact No
                </label>
                <input type="tel" name="contact_no" className="form-control" value={formData.contact_no} onChange={handleChange} placeholder="Enter phone number" required />
              </div>

              <div>
                <label className="form-label">
                  <CalendarDays size={30} className="icon-small" /> Date of Birth
                </label>
                <input type="date" name="date_of_birth" className="form-control" value={formData.date_of_birth} onChange={handleChange} required />
              </div>

              <div>
                <label className="form-label">
                  <CalendarClock size={30} className="icon-small" /> Age
                </label>
                <input
                  type="text"
                  name="age"
                  className="form-control"
                  value={formData.age || ''}
                  placeholder="Not calculated"
                  readOnly
                  style={{ backgroundColor: 'lightgray' }}
                />

              </div>

              <div>
                <label className="form-label">
                  <MapPin size={30} className="icon-small" /> Address
                </label>


                <input type="text" name="address_display" className="form-control" value={formData.address_display} readOnly onClick={toggleModal(setShowModal)} placeholder="Click to add address" style={{ cursor: 'pointer' }} />
              </div>

              <div>
                <label className="form-label">
                  <HeartPulse size={30} className="icon-small" /> Family History
                </label>
                <input
                  type="text"
                  name="family_history"
                  className="form-control"
                  value={familyHistoryTitles.join(', ')}
                  readOnly
                  onClick={toggleModal(setShowFamilyHistoryModal)}
                  placeholder="Click to add family history"
                  style={{ cursor: 'pointer' }}
                />
                {/* <input type="text" name="family_history" className="form-control" value={formData.family_history} readOnly onClick={toggleModal(setShowFamilyHistoryModal)} placeholder="Click to add family history" style={{ cursor: 'pointer' }} /> */}
              </div>

              <div>
                <label className="form-label">
                  <BookOpen size={30} className="icon-small" /> Past History
                </label>
                <input
                  type="text"
                  name="past_history"
                  className="form-control"
                  value={pastHistoryTitles.join(', ')}
                  readOnly
                  onClick={toggleModal(setShowDiseaseModal)}
                  placeholder="Click to add past history"
                  style={{ cursor: 'pointer' }}
                />

                {/* <input type="text" name="past_history" className="form-control" value={formData.past_history} readOnly onClick={toggleModal(setShowDiseaseModal)} placeholder="Click to add past history" style={{ cursor: 'pointer' }} /> */}
              </div>

              <div>
                <label className="form-label">
                  <Building2 size={30} className="icon-small" /> Case City
                </label>
                <input
                  type="text"
                  name="case_city"
                  className="form-control"
                  value={formData.case_city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  required
                />
              </div>

              <div>
                <label className="form-label">
                  <FileText size={30} className="icon-small" /> Case No
                </label>
                <input
                  type="number"
                  name="case_no"
                  className="form-control"
                  value={formData.case_no}
                  onChange={handleChange}
                  placeholder="Enter case number"
                  required
                />
              </div>

              <div>
                <label className="form-label">
                  <Wallet size={30} className="icon-small" /> Opening Balance
                </label>
                <input
                  type="number"
                  name="opening_balance"
                  className="form-control"
                  value={formData.opening_balance}
                  onChange={handleChange}
                  placeholder="Enter balance"
                />
              </div>

              <div>
                <label className="form-label">
                  <UserRound size={30} className="icon-small" /> Reference Name
                </label>
                <input
                  type="text"
                  name="reference_name"
                  className="form-control"
                  value={formData.reference_name}
                  onChange={handleChange}
                  placeholder="Enter reference name"
                />
              </div>

              <div>
                <label className="form-label">
                  <StickyNote size={30} className="icon-small" /> Note
                </label>
                <textarea
                  name="note"
                  className="form-control"
                  value={formData.note}
                  onChange={handleChange}
                  placeholder="Enter any notes"
                  rows="2"
                ></textarea>
              </div>

              <div>
                <label className="form-label">
                  <Globe size={30} className="icon-small" /> Is NRI
                </label>
                <div className="form-check">
                  <input
                    type="checkbox"
                    name="is_nri"
                    className="form-check-input"
                    checked={formData.is_nri}
                    onChange={handleChange}
                  />
                  <label className="form-check-label">Yes</label>
                </div>
              </div>

            </form>
          </div>

          <footer className="form-footer">
            <button type="submit" className="btn-primary large" onClick={handleSubmit}>
              Submit
            </button>
          </footer>
        </div>
      </div>

      { }
      <AddressModal
        show={showModal}
        onHide={() => setShowModal(false)}
        formData={formData}
        handleChange={handleChange}
        onSave={handleAddressModalSave}
        getAPI={getAPI}
        Post={Post}
      />

      <FamilyHistoryModal
        show={showFamilyHistoryModal}
        onHide={() => setShowFamilyHistoryModal(false)}
        onSave={handleFamilyHistoryModalSave}
        Post={Post}
        Get={Get}
        getAPI={getAPI}
      />

      <DiseaseModal
        show={showDiseaseModal}
        onHide={() => setShowDiseaseModal(false)}
        onSave={handleDiseaseModalSave}
        Post={Post}
        Get={Get}
        getAPI={getAPI}
      />

      <div className="mt-5">
        <h4>Patient Records</h4>
        <Table columns={columns} data={showData} />
      </div>

    </div>
  );
};

export default PatientForm;