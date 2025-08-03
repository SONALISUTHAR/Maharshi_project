import React from 'react';
import useOpd from './UseOpd';
import PatientForm from './PatientForm';
import ClinicalNotes from './ClinicalNotes';
import MedicinePrescriptionForm from './MedicinePrescriptionForm';
import SelectionModal from './SelectionModal';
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
    Post
  } = useOpd();
 console.log(selectedPatient)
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
        
        {/* Selected Patient Info */}
        {/* {selectedPatient && (
          <div style={styles.selectedPatientInfo}>
            <strong>Selected Patient:</strong> {selectedPatient.name || selectedPatient.patient_name}
            {selectedPatient.case_number && ` (Case: ${selectedPatient.case_number})`}
          </div>
        )}
         */}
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
      />

      <MedicinePrescriptionForm 
      Get={Get}
      Post={Post}
        selectedPatient={selectedPatient}
        patientId={selectedPatient?.id} 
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
    </div>
  );
};

export default Opd;