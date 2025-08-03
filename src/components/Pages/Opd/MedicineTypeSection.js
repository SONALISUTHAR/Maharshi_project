import React from 'react';

const MedicineTypeSection = ({ 
  title, 
  medicineData, 
  onMedicineChange 
}) => {
  const styles = {
    medicineSection: {
      border: '1px solid #ddd',
      borderRadius: '5px',
      padding: '15px',
      marginBottom: '20px',
      backgroundColor: '#fff',
      
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#444',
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
    }
  };

  return (
    <div style={styles.medicineSection}>
      <h3 style={styles.sectionTitle}>{title}</h3>
      <div style={styles.formRow}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Medicine</label>
          <input
            type="text"
            value={medicineData.medicine}
            onChange={(e) => onMedicineChange('medicine', e.target.value)}
            style={styles.input}
          />
        </div>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Instruction</label>
          <input
            type="text"
            value={medicineData.instruction}
            onChange={(e) => onMedicineChange('instruction', e.target.value)}
            style={styles.input}
          />
        </div>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Dose</label>
          <input
            type="text"
            value={medicineData.dose}
            onChange={(e) => onMedicineChange('dose', e.target.value)}
            style={styles.input}
          />
        </div>
      </div>
    </div>
  );
};

export default MedicineTypeSection;