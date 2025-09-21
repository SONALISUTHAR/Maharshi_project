import React, { useState } from 'react';
import useOpd from './UseOpd';
import PatientForm from './PatientForm';
import ClinicalNotes from './ClinicalNotes';
import MedicinePrescriptionForm from './MedicinePrescriptionForm';
import SelectionModal from './SelectionModal';
import PrintPrescriptionModal from './PrintPrescriptionModal';
import { PostAdd } from '@mui/icons-material';

const Opd = () => {
  const {
    searchTerm,
    patientFormData,
    clinicalNotesData,
    modalState,
    filteredItems,
    hasSearchResults,
    filteredPatients,
    patientSymptoms,
    setPatientSymptoms,
    isLoadingPatients,
    searchError,
    handleSearchChange,
    handlePatientChange,
    handlePatientSubmit,
    handleClinicalNotesSubmit,
    handlePatientSelect,
    openModal,
    closeModal,
    handleModalSearch,
    selectedPatient,
    toggleSelection,
    submitModalSelection,
    handleAddNewItem,
    removeCategory,
    addNewRow,
    setModalState,
    Get,
    Post,
    paymentType , 
    paymentData,
    paymentFormData,
    setPaymentFormData,
    handlePaymentSubmit,
    setPaymentType,
    printModalState,
    handleMedicinePrescriptionSubmit,
    closePrintModal,

  } = useOpd();

  // Add diagnosis state management
  const [patientDiagnoses, setPatientDiagnoses] = useState([]);
  const [notes, setNotes] = useState('');

  console.log(selectedPatient);

  // Function to get symptom IDs for OPD submission
  const getSymptomIds = () => {
    return patientSymptoms
      .map(symptom => symptom.symptomToPatientId || symptom.id)
      .filter(id => id); // Remove any undefined/null values
  };

  // Function to get diagnosis IDs for OPD submission  
  const getDiagnosisIds = () => {
    return patientDiagnoses
      .map(diagnosis => diagnosis.id)
      .filter(id => id); // Remove any undefined/null values
  };

  const styles = {
    container: {
      padding: '30px',
      fontFamily: 'Arial, sans-serif',
    },
    searchSection: {
      marginBottom: '30px',
      position: 'relative',
    },
    searchContainer: {
      position: 'relative',
      display: 'inline-block',
    },
    searchInput: {
      width: '300px',
      padding: '8px',
      fontSize: '14px',
      border: '1px solid #ccc',
      borderRadius: '4px',
    },
    searchResults: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      backgroundColor: '#fff',
      border: '1px solid #ccc',
      borderTop: 'none',
      borderRadius: '0 0 4px 4px',
      maxHeight: '200px',
      overflowY: 'auto',
      zIndex: 1000,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    },
    searchResultItem: {
      padding: '10px',
      cursor: 'pointer',
      borderBottom: '1px solid #eee',
      backgroundColor: '#fff',
    },
    searchResultItemHover: {
      backgroundColor: '#f5f5f5',
    },
    searchResultName: {
      fontWeight: 'bold',
      color: '#333',
    },
    searchResultDetails: {
      fontSize: '12px',
      color: '#666',
      marginTop: '2px',
    },
    loadingText: {
      padding: '10px',
      textAlign: 'center',
      color: '#666',
      fontStyle: 'italic',
    },
    errorText: {
      color: '#d32f2f',
      fontSize: '12px',
      marginTop: '4px',
    },
    noResults: {
      padding: '10px',
      textAlign: 'center',
      color: '#666',
      fontStyle: 'italic',
    },
    label: {
      marginBottom: '6px',
      fontWeight: 'bold',
      display: 'block',
    },
    selectedPatientInfo: {
      marginTop: '10px',
      padding: '8px',
      backgroundColor: '#e3f2fd',
      borderRadius: '4px',
      fontSize: '14px',
    },
    notesSection: {
      margin: '20px 0',
      padding: '15px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      backgroundColor: '#f9f9f9',
    },
    notesLabel: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: 'bold',
      color: '#333',
    },
    notesTextarea: {
      width: '100%',
      minHeight: '80px',
      padding: '8px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      fontSize: '14px',
      resize: 'vertical',
    }
  };
 
  const handleResultItemHover = (e) => {
    e.target.style.backgroundColor = '#f5f5f5';
  };

  const handleResultItemLeave = (e) => {
    e.target.style.backgroundColor = '#fff';
  };

  return (
    <div style={styles.container}> 
      {/* Search Section */}
      <div style={styles.searchSection}>
        <label style={styles.label}>Search Patient:</label>
        <div style={styles.searchContainer}>
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Type patient name to search..."
            style={styles.searchInput}
          />
          
          {/* Search Results Dropdown */}
          {(filteredPatients.length > 0 || isLoadingPatients || searchError) && searchTerm && (
            <div style={styles.searchResults}>
              {isLoadingPatients && (
                <div style={styles.loadingText}>Searching patients...</div>
              )}
              
              {searchError && (
                <div style={styles.errorText}>{searchError}</div>
              )}
              
              {!isLoadingPatients && !searchError && filteredPatients.length === 0 && searchTerm && (
                <div style={styles.noResults}>No patients found</div>
              )}
              
              {filteredPatients.map((patient, index) => (
                <div
                  key={patient.id || patient.patient_id || index}
                  style={styles.searchResultItem}
                  onMouseEnter={handleResultItemHover}
                  onMouseLeave={handleResultItemLeave}
                  onClick={() => handlePatientSelect(patient)}
                >
                  <div style={styles.searchResultName}>
                    {patient.name || patient.patient_name || 'Unknown Name'}
                  </div>
                  <div style={styles.searchResultDetails}>
                    {patient.case_number && `Case: ${patient.case_number}`}
                    {patient.case_number && patient.contact_number && ' | '}
                    {patient.contact_number && `Contact: ${patient.contact_number}`}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {searchError && (
          <div style={styles.errorText}>{searchError}</div>
        )}
      </div>

      <PatientForm 
        formData={patientFormData}
        handleChange={handlePatientChange}
        handleSubmit={handlePatientSubmit}
        Get={Get}
        isLoading={isLoadingPatients}
        selectedPatient={selectedPatient}
      />

      <ClinicalNotes
        clinicalNotesData={clinicalNotesData}
        openModal={openModal}
        removeCategory={removeCategory}
        addNewRow={addNewRow}
        handleClinicalNotesSubmit={handleClinicalNotesSubmit}
        selectedPatient={selectedPatient}
        patientSymptoms={patientSymptoms}
        setPatientSymptoms={setPatientSymptoms}
        // Add diagnosis props
        patientDiagnoses={patientDiagnoses}
        setPatientDiagnoses={setPatientDiagnoses}
        Get={Get}
        Post={Post}
      />

      {/* Notes Section */}
      {/* <div style={styles.notesSection}>
        <label style={styles.notesLabel}>Additional Notes:</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter any additional notes for this prescription..."
          style={styles.notesTextarea}
        />
      </div> */}

      <MedicinePrescriptionForm 
        Get={Get}
        Post={Post}
        selectedPatient={selectedPatient}
        patientId={selectedPatient?.id}
        // Pass the symptom and diagnosis IDs
        selectedSymptoms={getSymptomIds()}
        selectedDiagnoses={patientDiagnoses}
        notes={notes}
        setPaymentType={setPaymentType} 
        paymentType={paymentType}
        paymentData={paymentData}
        paymentFormData={paymentFormData}
        setPaymentFormData={setPaymentFormData}
        handlePaymentSubmit={handlePaymentSubmit}
        handleMedicinePrescriptionSubmit={handleMedicinePrescriptionSubmit}
      />

      {modalState.isOpen && (
        <SelectionModal
          modalState={modalState}
          filteredItems={filteredItems}
          hasSearchResults={hasSearchResults}
          closeModal={closeModal}
          handleModalSearch={handleModalSearch}
          toggleSelection={toggleSelection}
          submitModalSelection={submitModalSelection}
          setModalState={setModalState}
          handleAddNewItem={handleAddNewItem}
          clinicalNotesData={clinicalNotesData} 
        />
      )}

      {/* Print Prescription Modal */}
      <PrintPrescriptionModal
        isOpen={printModalState.isOpen}
        prescriptionData={printModalState.prescriptionData}
        onClose={closePrintModal}
      />
    </div>
  );
};

export default Opd;