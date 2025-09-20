import React from 'react';

const PatientForm = ({
  formData,
  handleChange,
  handleSubmit,
  Get,
  isLoading = false,
  selectedPatient = null
}) => {
  const styles = {
    form: {
      border: '1px solid #ccc',
      padding: '25px',
      borderRadius: '8px',
      maxWidth: '1200px',
      backgroundColor: '#f5f7fa',
      marginBottom: '40px',
      margin: "0 auto",
      position: 'relative',
    },
    formTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#333',
      borderBottom: '2px solid #1976d2',
      paddingBottom: '10px',
    },
    formRow: {
      display: 'flex',
      flexWrap: 'wrap',
      marginBottom: '20px',
      gap: '20px',
    },
    fieldGroup: {
      display: 'flex',
      flexDirection: 'column',
      flex: '1',
      minWidth: '200px',
      maxWidth: '250px',
    },
    label: {
      marginBottom: '6px',
      fontWeight: 'bold',
    },
    input: {
      padding: '8px',
      fontSize: '14px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      backgroundColor: isLoading ? '#f5f5f5' : '#fff',
    },
    textarea: {
      padding: '8px',
      fontSize: '14px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      resize: 'vertical',
      backgroundColor: isLoading ? '#f5f5f5' : '#fff',
    },
    submitButton: {
      padding: '10px 20px',
      fontSize: '16px',
      backgroundColor: '#1976d2',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      marginTop: '10px',
      opacity: isLoading ? 0.6 : 1,
    },
    loadingOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '8px',
      zIndex: 10,
    },
    loadingText: {
      fontSize: '16px',
      color: '#666',
      fontWeight: 'bold',
    },
    patientInfo: {
      backgroundColor: '#e8f5e8',
      padding: '10px',
      borderRadius: '4px',
      marginBottom: '15px',
      fontSize: '14px',
      border: '1px solid #4caf50',
    },
  };

  return (
    <div style={styles.form}>
      {isLoading && (
        <div style={styles.loadingOverlay}>
          <div style={styles.loadingText}>Loading patient data...</div>
        </div>
      )}

      <h2 style={styles.formTitle}>Patient Information</h2>

      {/* {selectedPatient && (
        <div style={styles.patientInfo}>
          <strong>Patient Selected:</strong> {selectedPatient.name || selectedPatient.patient_name}
          {selectedPatient.patient_id && ` (ID: ${selectedPatient.patient_id})`}
        </div>
      )} */}


      <div style={styles.formRow}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Patient Name</label>
          <input
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            style={styles.input}
            disabled={isLoading}
            placeholder="Enter patient name"
          />
        </div>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Gender</label>
          <input
            type="text"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            style={styles.input}
            disabled={isLoading}
            placeholder="Enter gender"
          />
        </div>

        <div style={styles.fieldGroup}>
          <label style={styles.label}>Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            style={styles.input}
            disabled={isLoading}
          />
        </div>
      </div>

      <div style={styles.formRow}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Case Number</label>
          <input
            type="text"
            name="caseNo"
            value={formData.caseNo}
            onChange={handleChange}
            style={styles.input}
            disabled={isLoading}
            placeholder="Enter case number"
          />
        </div>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Case City</label>
          <input
            type="text"
            name="caseCity"
            value={formData.caseCity}
            onChange={handleChange}
            style={styles.input}
            disabled={isLoading}
            placeholder="Enter case city"
          />
        </div>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Contact Number</label>
          <input
            type="tel"
            name="contactNo"
            value={formData.contactNo}
            onChange={handleChange}
            style={styles.input}
            disabled={isLoading}
            placeholder="Enter contact number"
          />
        </div>
      </div>

      <div style={styles.formRow}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="3"
            style={styles.textarea}
            disabled={isLoading}
            placeholder="Enter patient address"
          />
        </div>
      </div>

      <div style={styles.formRow}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Family History</label>
          <textarea
            name="familyHistory"
            value={formData.familyHistory}
            onChange={handleChange}
            rows="3"
            style={styles.textarea}
            disabled={isLoading}
            placeholder="Enter family medical history"
          />
        </div>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Past History</label>
          <textarea
            name="pastHistory"
            value={formData.pastHistory}
            onChange={handleChange}
            rows="3"
            style={styles.textarea}
            disabled={isLoading}
            placeholder="Enter past medical history"
          />
        </div>
      </div>

   
    </div>
  );
};

export default PatientForm;