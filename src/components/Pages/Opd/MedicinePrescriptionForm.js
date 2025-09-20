import React, { useState, useEffect } from 'react';
import { Plus, Clock, Pill, User, CheckCircle, X, Edit3, Search } from 'lucide-react';
import './MedicinePrescriptionForm.css';

const MedicinePrescriptionForm = ({ 
  medicinePrescriptionData = {
    date: '',
    rxDays: '',
    dilution: [],
    biochemic: [],
    trituration: [],
    motherTincture: [],
  }, 
  handleMedicinePrescriptionChange, 
  handleMedicineChange, 
  isLoading,
  selectedPatient,
  patientId,
  Get,
  Post, 
  setPaymentType,
  paymentType, // 'individual' or 'group'
  paymentData, // Payment data from parent
  paymentFormData, // Payment form data
  setPaymentFormData, // Function to update payment form data
  handlePaymentSubmit,
  selectedSymptoms = [], // Array of symptom IDs
  selectedDiagnoses = [], // Array of diagnosis objects from DiagnosisModal
  notes = ''
}) => {
  const [isPayingFees, setIsPayingFees] = useState(false);
  const [rxDays, setRxDays] = useState(0);
  const [rxType, setRxType] = useState('');
  const [showRxPopup, setShowRxPopup] = useState(false);
  const [showInstructionPopup, setShowInstructionPopup] = useState(false);
  const [customMonthInput, setCustomMonthInput] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [currentInstructionTarget, setCurrentInstructionTarget] = useState(null);
  const [instructionInput, setInstructionInput] = useState('');
  const [age, setAge] = useState('');
  const [dob, setDob] = useState('');
  const [categoryDoses, setCategoryDoses] = useState({});
  const [medicineList, setMedicineList] = useState([]);
  const [medicineFields, setMedicineFields] = useState({});
  const [manualDoses, setManualDoses] = useState({});
  const [apiMedicines, setApiMedicines] = useState([]);
  const [medicineInstructions, setMedicineInstructions] = useState([]);
  const [selectedInstructionId, setSelectedInstructionId] = useState('');
  const [loading, setLoading] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [medicineSearch, setMedicineSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    { key: "Dilution", name: "Dilution", icon: "💧" },
    { key: "Biochemic", name: "Biochemic", icon: "⚗️" },
    { key: "Trituration", name: "Trituration", icon: "🧪" },
    { key: "Mother_Tincture", name: "Mother Tincture", icon: "🌿" },
    { key: "Sac_Lac", name: "Sac Lac", icon: "🥛" },
    { key: "YT", name: "YT", icon: "🔬" },
    { key: "Other", name: "Other", icon: "📦" }
  ];

  // console.log(selectedPatient)
  
  const commonInstructions = [
    "Take before meals",
    "Take after meals",
    "Take on empty stomach",
    "Take with water",
    "Take at bedtime",
    "Take twice daily",
    "Take three times daily",
    "As needed"
  ];

  console.log(patientId)

  useEffect(() => {
    fetchMedicines();
    fetchMedicineInstructions();
  }, []);

  // Function to fetch medicine instructions from API
  const fetchMedicineInstructions = async () => {
    try {
      // Check if Get function is available
      if (!Get || typeof Get !== 'function') {
        console.error('Get function is not available. Please check if it is passed as a prop.');
        setMedicineInstructions([]);
        return;
      }

      console.log('Fetching medicine instructions...');
      const response = await Get('medicineInstruction');
      const data = response.results || response;

      const instructionsArray = Array.isArray(data) ? data : [];
      setMedicineInstructions(instructionsArray);
      
      // Set default instruction ID if available
      if (instructionsArray.length > 0) {
        setSelectedInstructionId(instructionsArray[0].id);
      }
      
      console.log('Medicine instructions fetched:', instructionsArray);
    } catch (error) {
      console.error('Error fetching medicine instructions:', error.response?.data || error);
      setMedicineInstructions([]);
    }
  };
console.log(patientId)
  // Function to create medicine to patient relationship
  const createMedicineToPatient = async (medicineId, instructionId, dose) => {
    try {
      // Check if Post function is available
      if (!Post || typeof Post !== 'function') {
        throw new Error('Post function is not available. Please check if it is passed as a prop.');
      }

      const medicineToPatientPayload = {
        medicine: medicineId,
        instruction: instructionId,
        dose: dose,
        date: new Date().toISOString().split('T')[0], // Current date in YYYY-MM-DD format
        patient: patientId
      };
      
      console.log('Creating medicine to patient relationship:', medicineToPatientPayload);
      
      const response = await Post('medicineToPatient', medicineToPatientPayload);
      
      console.log('Medicine to patient response:', response);
      
      if (response.status === 201 || response.status === 200) {
        return response.data || response;
      } else {
        throw new Error('Failed to create medicine to patient relationship');
      }
    } catch (error) {
      console.error('Error creating medicine to patient relationship:', error);
      throw error;
    }
  };
  

  const handleMedicinePrescriptionSubmit = async () => {
    if (!patientId) {
      alert('Patient ID is required');
      return;
    }
  
    if (medicineList.length === 0) {
      alert('Please add at least one medicine');
      return;
    }
  
    if (!rxDays || rxDays === 0) {
      alert('Please select treatment duration');
      return;
    }
  
    // Validate that we have symptoms and diagnoses
    if (!selectedSymptoms || selectedSymptoms.length === 0) {
      alert('Please add at least one symptom before submitting the prescription');
      return;
    }
  
    if (!selectedDiagnoses || selectedDiagnoses.length === 0) {
      alert('Please add at least one diagnosis before submitting the prescription');
      return;
    }
  
    // Check if Post function is available
    if (!Post || typeof Post !== 'function') {
      alert('Post function is not available. Please check if it is passed as a prop.');
      return;
    }
  
    setSubmitting(true);
  
    try {
      // Collect medicine_to_patient IDs from list
      const medicineToPatientIds = [];
      const otherMedicines = [];
  
      medicineList.forEach((med) => {
        if (med.medicineToPatientId) {
          // Medicine was added via API — collect ID
          medicineToPatientIds.push(med.medicineToPatientId);
        } else {
          // Custom (manual) medicine entry
          otherMedicines.push({
            name: med.name,
            category: med.category,
            dose: med.dose,
            instruction: med.instruction,
          });
        }
      });
  
      // Construct the payload for OPD POST request
      const payload = {
        patient: patientId,
        date: new Date().toISOString().split('T')[0], // e.g., "2025-07-25"
        symptoms: selectedSymptoms, // array of symptom UUIDs - must not be empty
        diagnosis: selectedDiagnoses.map(d => d.id), // extract only diagnosis IDs - must not be empty
        medicine_to_patient: medicineToPatientIds, // IDs from medicineToPatient API
        other_medicine: otherMedicines, // any custom entries
        rx_days: `${rxDays} days`,
        notes: notes || ''
      };
  
      console.log('Submitting OPD payload:', payload);
  
      // Prepare payment payload according to your API requirements
      // Convert numeric values to strings to match backend expectation
      const paymentPayload = {
        payment_option: paymentType,
        patient_id: patientId,
        payment_mode: paymentFormData.payment_mode,
        today_fee: String(paymentData?.individual?.today_fee || 0), // Convert to string
        pay_opening_balance: false,
        amount_pay: String(paymentFormData.amount_pay || 0), // Convert to string
        notes: paymentFormData.notes || 'Prescription payment',
        date: paymentFormData.date || new Date().toISOString().split('T')[0],
        previous_group_advance: paymentType === 'group'
      };
  
      console.log('Submitting payment payload:', paymentPayload);
      
      // Call payFees API (but continue even if it fails)
      try {
        const paymentResponse = await Post('payFees', paymentPayload);
        console.log('Payment API response:', paymentResponse);
      } catch (paymentError) {
        console.error('Payment API failed, but continuing with OPD:', paymentError);
        // You can optionally show a warning here instead of an alert
      }
  
      // Submit the prescription (continue even if payment failed)
      const opdResponse = await Post('opd', payload);
      console.log('OPD API response:', opdResponse);
  
      if (opdResponse.status === 201 || opdResponse.status === 200) {
        alert('Prescription submitted successfully!');
  
        // Clear form
        setMedicineList([]);
        setMedicineFields({});
        setCategoryDoses({});
        setManualDoses({});
        setRxDays(0);
        setRxType('');
        setPaymentFormData({
          amount_pay: 0,
          payment_mode: 'unpaied',
          notes: ''
        });
  
        // Optional: notify parent
        if (handleMedicinePrescriptionChange) {
          handleMedicinePrescriptionChange(opdResponse.data || opdResponse);
          console.log(opdResponse.data)
        }
      } else {
        throw new Error('Failed to submit prescription');
      }
  
    } catch (error) {
      console.error('Error submitting prescription:', error);
      alert('Error submitting prescription. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };







  // const handleMedicinePrescriptionSubmit = async () => {
  //   if (!patientId) {
  //     alert('Patient ID is required');
  //     return;
  //   }
  
  //   if (medicineList.length === 0) {
  //     alert('Please add at least one medicine');
  //     return;
  //   }
  
  //   if (!rxDays || rxDays === 0) {
  //     alert('Please select treatment duration');
  //     return;
  //   }
  
  //   // Validate that we have symptoms and diagnoses
  //   if (!selectedSymptoms || selectedSymptoms.length === 0) {
  //     alert('Please add at least one symptom before submitting the prescription');
  //     return;
  //   }
  
  //   if (!selectedDiagnoses || selectedDiagnoses.length === 0) {
  //     alert('Please add at least one diagnosis before submitting the prescription');
  //     return;
  //   }
  
  //   // Check if Post function is available
  //   if (!Post || typeof Post !== 'function') {
  //     alert('Post function is not available. Please check if it is passed as a prop.');
  //     return;
  //   }
  
  //   setSubmitting(true);
  
  //   try {
  //     // Collect medicine_to_patient IDs from list
  //     const medicineToPatientIds = [];
  //     const otherMedicines = [];
  
  //     medicineList.forEach((med) => {
  //       if (med.medicineToPatientId) {
  //         // Medicine was added via API — collect ID
  //         medicineToPatientIds.push(med.medicineToPatientId);
  //       } else {
  //         // Custom (manual) medicine entry
  //         otherMedicines.push({
  //           name: med.name,
  //           category: med.category,
  //           dose: med.dose,
  //           instruction: med.instruction,
  //         });
  //       }
  //     });
  
  //     // Construct the payload for OPD POST request
  //     const payload = {
  //       patient: patientId,
  //       date: new Date().toISOString().split('T')[0], // e.g., "2025-07-25"
  //       symptoms: selectedSymptoms, // array of symptom UUIDs - must not be empty
  //       diagnosis: selectedDiagnoses.map(d => d.id), // extract only diagnosis IDs - must not be empty
  //       medicine_to_patient: medicineToPatientIds, // IDs from medicineToPatient API
  //       other_medicine: otherMedicines, // any custom entries
  //       rx_days: `${rxDays} days`,
  //       notes: notes || ''
  //     };
  //     if (paymentFormData.amount_pay > 0) {
  //       await handlePaymentSubmit(
  //         patientId,
  //         paymentFormData.amount_pay,
  //         paymentFormData.payment_mode,
  //         paymentFormData.notes
  //       );
  //     }
  //     console.log('Submitting OPD payload:', payload);
  
  //     const response = await Post('opd', payload);
  
  //     if (response.status === 201 || response.status === 200) {
  //       alert('Prescription submitted successfully!');
  
  //       // Clear form
  //       setMedicineList([]);
  //       setMedicineList([]);
  //       setMedicineFields({});
  //       setCategoryDoses({});
  //       setManualDoses({});
  //       setRxDays(0);
  //       setRxType('');
  //       setPaymentFormData({
  //         amount_pay: 0,
  //         payment_mode: 'unpaied',
  //         notes: ''
  //       });
  
  //       // Optional: notify parent
  //       if (handleMedicinePrescriptionChange) {
  //         handleMedicinePrescriptionChange(response.data || response);
  //         console.log(response.data)
  //       }
  //     } else {
  //       throw new Error('Failed to submit prescription');
  //     }
  
  //   } catch (error) {
  //     console.error('Error submitting prescription:', error);
  //     alert('Error submitting prescription. Please try again.');
  //   } finally {
  //     setSubmitting(false);
  //   }
  // };

  const fetchMedicines = async () => {
    try {
      // Check if Get function is available
      if (!Get || typeof Get !== 'function') {
        console.error('Get function is not available. Please check if it is passed as a prop.');
        setApiMedicines([]);
        return;
      }

      const response = await Get('medicine');
      const data = response.results || response;

      setApiMedicines(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching medicines:', error.response?.data || error);
      setApiMedicines([]);
    }
  };

  const calculateAge = (dobValue) => {
    const birthDate = new Date(dobValue);
    const diff = Date.now() - birthDate.getTime();
    const ageDate = new Date(diff);
    const calculatedAge = Math.abs(ageDate.getUTCFullYear() - 1970);
    setAge(calculatedAge);
  };

  const handleDobChange = (e) => {
    const dobValue = e.target.value;
    setDob(dobValue);
    calculateAge(dobValue);
  };

  const setRxDaysHandler = (days, label) => {
    setRxDays(days);
    setRxType(label);
    setShowRxPopup(false);
  };

  const applyCustomRx = () => {
    const months = parseInt(customMonthInput);
    if (months) {
      setRxDaysHandler(months * 30, `${months} month(s)`);
      setCustomMonthInput('');
      setShowCustomInput(false);
    }
  };

  const calculateDose = (category) => {
    let dramMultiplier = 0;
    if (rxType === 'week') dramMultiplier = 0.5;
    else if (rxType === 'half') dramMultiplier = 1;
    else if (rxType.includes('month')) dramMultiplier = parseInt(rxType) * 2;

    let dose = "";
    if (["Dilution", "Biochemic", "Trituration"].includes(category)) {
      dose = `${6 * rxDays} tabs - ${dramMultiplier} drams`;
    } else if (category === "Mother_Tincture") {
      dose = `${rxType === 'week' ? 7 : rxType === 'half' ? 15 : parseInt(rxType) * 30} ml`;
    } else if (category === "Sac_Lac") {
      dose = `${6 * rxDays} tabs`;
    } else {
      dose = "manual";
    }

    setCategoryDoses(prev => ({ ...prev, [category]: dose }));
  };

  const addMedicineField = (category) => {
    const newField = {
      id: Date.now(),
      category,
      name: '',
      instruction: '',
      medicineData: null
    };
    
    setMedicineFields(prev => ({
      ...prev,
      [category]: [...(prev[category] || []), newField]
    }));
  };

  const updateMedicineField = (category, id, field, value) => {
    setMedicineFields(prev => ({
      ...prev,
      [category]: prev[category].map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const toggleMedicineDropdown = (category, id) => {
    if (openDropdownId === id) {
      setOpenDropdownId(null);
    } else {
      setOpenDropdownId(id);
      setMedicineSearch('');
    }
  };

  const selectMedicine = async (medicine, category, id) => {
    try {
      // Check API function existence
      if (!Post || typeof Post !== 'function') {
        alert('Post function is not available. Please check if it is passed as a prop.');
        return;
      }
  
      if (!patientId) {
        alert('Patient ID is required to select medicine');
        return;
      }
  
      if (!selectedInstructionId) {
        alert('No instruction available. Please check medicine instructions.');
        return;
      }
  
      setLoading(true);
  
      // Update field data
      updateMedicineField(category, id, 'name', medicine.name);
      updateMedicineField(category, id, 'medicineData', medicine);
  
      // Get dose for this category
      let dose = categoryDoses[category] || "6 tab per day";
      if (dose === "manual" && manualDoses[category]) {
        dose = manualDoses[category];
      }
  
      // Call medicineToPatient API when medicine is selected
      const medicineToPatientResponse = await createMedicineToPatient(
        medicine.id,
        selectedInstructionId,
        dose
      );
  
      console.log('Medicine to patient relationship created:', medicineToPatientResponse);
  
      // Store the relationship data in the field for later use
      updateMedicineField(category, id, 'medicineToPatientId', medicineToPatientResponse.id);
      updateMedicineField(category, id, 'instructionId', selectedInstructionId);
  
      // Set instruction text from selected instruction
      const selectedInstruction = medicineInstructions.find(inst => inst.id === selectedInstructionId);
      const instructionText = selectedInstruction?.instruction_title || "Take as directed";
      updateMedicineField(category, id, 'instruction', instructionText);
  
      setOpenDropdownId(null);
  
      // Immediately add medicine to medicineList so submission will work
      addToMedicineList(category, {
        id,
        category,
        name: medicine.name,
        instruction: instructionText,
        dose: dose,
        medicineData: medicine,
        medicineToPatientId: medicineToPatientResponse.id,
        instructionId: selectedInstructionId
      });
  
      // Show success message
      alert('Medicine added successfully to patient!');
    } catch (error) {
      console.error('Error selecting medicine:', error);
      alert(`Error adding medicine: ${error.message}. Please try again.`);
      // Reset field on error
      updateMedicineField(category, id, 'name', '');
      updateMedicineField(category, id, 'medicineData', null);
      updateMedicineField(category, id, 'instruction', '');
    } finally {
      setLoading(false);
    }
  };
  
  const openInstructionPopup = (category, id) => {
    setCurrentInstructionTarget({ category, id });
    setShowInstructionPopup(true);
  };

  const setInstruction = () => {
    if (currentInstructionTarget) {
      const { category, id } = currentInstructionTarget;
      updateMedicineField(category, id, 'instruction', instructionInput);
      setInstructionInput('');
      setCurrentInstructionTarget(null);
      setShowInstructionPopup(false);
    }
  };

  const updateManualDose = (category, value) => {
    setManualDoses(prev => ({ ...prev, [category]: value }));
  };

  const addToMedicineList = (category, field) => {
    if (field.name) {
      let dose = categoryDoses[category] || "Not calculated";
      
      if (dose === "manual" && manualDoses[category]) {
        dose = manualDoses[category];
      }
      
      const newMedicine = {
        id: Date.now(),
        category,
        name: field.name,
        instruction: field.instruction,
        dose,
        medicineData: field.medicineData,
        medicineToPatientId: field.medicineToPatientId,
        instructionId: field.instructionId
      };
      setMedicineList(prev => [...prev, newMedicine]);
    }
  };

  const removeMedicine = (id) => {
    setMedicineList(prev => prev.filter(med => med.id !== id));
  };

  const closePopups = () => {
    setShowRxPopup(false);
    setShowInstructionPopup(false);
    setShowCustomInput(false);
  };

  const getFilteredMedicines = (category, id) => {
    if (openDropdownId !== id) return [];
    
    const categoryMedicines = apiMedicines.filter(med => 
      med.category_title === category || 
      (category === "Mother_Tincture" && med.category_title === "Mother Tincture")
    );
    
    if (!medicineSearch) return categoryMedicines;
    
    return categoryMedicines.filter(med => 
      med.name.toLowerCase().includes(medicineSearch.toLowerCase())
    );
  };

  return (
    <div className="form-container">
      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner">Processing...</div>
        </div>
      )}
      
      {(showRxPopup || showInstructionPopup) && (
        <div className="overlay" onClick={closePopups}>
          {showRxPopup && (
            <div className="popup" onClick={e => e.stopPropagation()}>
              <div className="popup-header">
                <h4>
                  <Clock className="icon" size={24} />
                  Select Rx Duration
                </h4>
                <button className="close-btn" onClick={closePopups}><X size={24} /></button>
              </div>
              <div className="popup-buttons">
                <button className="btn-blue" onClick={() => setRxDaysHandler(7, 'week')}>A Week (7 days)</button>
                <button className="btn-green" onClick={() => setRxDaysHandler(15, 'half')}>Half Month (15 days)</button>
                <button className="btn-purple" onClick={() => setShowCustomInput(true)}>Custom Duration</button>
              </div>
              {showCustomInput && (
                <div className="custom-input">
                  <label>Enter months:</label>
                  <div className="custom-input-row">
                    <input 
                      type="number" 
                      placeholder="Number of months" 
                      value={customMonthInput} 
                      onChange={e => setCustomMonthInput(e.target.value)} 
                    />
                    <button className="btn-blue" onClick={applyCustomRx}>Apply</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {showInstructionPopup && (
            <div className="popup" onClick={e => e.stopPropagation()}>
              <div className="popup-header">
                <h4>
                  <Edit3 className="icon" size={24} />
                  Select Instruction
                </h4>
                <button className="close-btn" onClick={closePopups}><X size={24} /></button>
              </div>
              <div className="instruction-list">
                {commonInstructions.map(instruction => (
                  <button 
                    key={instruction} 
                    className="instruction-btn" 
                    onClick={() => setInstructionInput(instruction)}
                  >
                    {instruction}
                  </button>
                ))}
              </div>
              <div className="custom-instruction">
                <label>Or enter custom instruction:</label>
                <input 
                  type="text" 
                  placeholder="Enter instruction" 
                  value={instructionInput} 
                  onChange={e => setInstructionInput(e.target.value)} 
                />
              </div>
              <button className="btn-blue full-width" onClick={setInstruction}>Set Instruction</button>
            </div>
          )}
        </div>
      )}

      <div className="form-main max-width">
        <div className="card">
          <header className="card-header">
            <h1>
              <User className="icon" size={32} />
              Patient Case Entry Form
            </h1>
          </header>

          <section className="patient-info">
            <div className="grid-3">
              <div>
                <label>Treatment Duration</label>
                <button className="btn-blue full-width" onClick={() => setShowRxPopup(true)}>
                  <Clock className="icon-small" size={16} />
                  Select Duration
                </button>
                {rxDays > 0 && (
                  <div className="duration-display">
                    {rxDays} days ({rxType})
                  </div>
                )}
              </div>
              {/* <div>
                <label>Medicine Instruction</label>
                <select 
                  value={selectedInstructionId} 
                  onChange={(e) => setSelectedInstructionId(e.target.value)}
                  className="instruction-select"
                >
                  <option value="">Select Instruction</option>
                  {medicineInstructions.map(instruction => (
                    <option key={instruction.id} value={instruction.id}>
                      {instruction.instruction_title}
                    </option>
                  ))}
                </select>
              </div> */}
            </div>
          </section>

          <section className="medicine-section">
            <h2>
              <Pill className="icon" size={24} />
              Medicine Categories
            </h2>
            <div className="grid-2">
              {categories.map(category => (
                <div key={category.key} className="category-card">
                  <header className="category-header">
                    <span className="category-icon">{category.icon}</span>
                    <h3>{category.name}</h3>
                  </header>

                  <div className="dose-calculation">
                    <div className="dose-header">
                      <span>Dose Calculation:</span>
                      <button className="btn-blue small" onClick={() => calculateDose(category.key)}>Calculate</button>
                    </div>
                    {categoryDoses[category.key] === "manual" ? (
                      <div className="manual-dose">
                        <span>Manual:</span>
                        <input 
                          type="text" 
                          placeholder="Enter dose manually" 
                          value={manualDoses[category.key] || ''} 
                          onChange={e => updateManualDose(category.key, e.target.value)} 
                        />
                      </div>
                    ) : (
                      <div className="dose-display">{categoryDoses[category.key] || 'Not calculated'}</div>
                    )}
                  </div>

                  <div className="medicine-fields">
                    {(medicineFields[category.key] || []).map(field => (
                      <div key={field.id} className="medicine-field">
                        <div className="medicine-dropdown-container">
                          <button 
                            className="medicine-select-btn" 
                            onClick={() => toggleMedicineDropdown(category.key, field.id)}
                            disabled={loading}
                          >
                            {loading && openDropdownId === field.id ? 'Processing...' : (field.name || 'Select Medicine')}
                          </button>
                          {openDropdownId === field.id && (
                            <div className="medicine-dropdown">
                              <div className="dropdown-search">
                                <Search className="search-icon" size={16} />
                                <input
                                  type="text"
                                  placeholder="Search medicines..."
                                  value={medicineSearch}
                                  onChange={(e) => setMedicineSearch(e.target.value)}
                                />
                              </div>
                              <div className="dropdown-list">
                                {getFilteredMedicines(category.key, field.id).map(medicine => (
                                  <div
                                    key={medicine.id}
                                    className="dropdown-item"
                                    onClick={() => selectMedicine(medicine, category.key, field.id)}
                                  >
                                    <div className="medicine-name">{medicine.name}</div>
                                    <div className="medicine-details">
                                      {medicine.company_name} | {medicine.medicine_code}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        <button className="btn-gray small" onClick={() => openInstructionPopup(category.key, field.id)}>
                          <Edit3 size={16} />
                        </button>
                        <button 
                          className="btn-green small" 
                          onClick={() => addToMedicineList(category.key, field)}
                          disabled={!field.name || loading}
                        >
                          <CheckCircle size={16} />
                        </button>
                      </div>
                    ))}
                    <button 
                      className="btn-primary small" 
                      onClick={() => addMedicineField(category.key)}
                      disabled={loading}
                    >
                      <Plus size={16} /> Add Medicine
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="medicine-summary">
            <h2>Prescription Summary</h2>
            {medicineList.length === 0 ? (
              <p>No medicines added yet.</p>
            ) : (
              <ul>
                {medicineList.map(med => (
                  <li key={med.id} className="summary-item">
                    <div className="summary-main">
                      <span className="summary-name">{med.category} - {med.name}</span>
                      <span className="summary-dose">Dose: {med.dose}</span>
                      <span className="summary-instruction">Instruction: {med.instruction || 'None'}</span>
                      {med.medicineData && (
                        <span className="summary-details">
                          Company: {med.medicineData.company_name} | Code: {med.medicineData.medicine_code}
                        </span>
                      )}
                      {med.medicineToPatientId && (
                        <span className="summary-details">
                          Medicine-Patient ID: {med.medicineToPatientId}
                        </span>
                      )}
                    </div>
                    <button className="btn-red small" onClick={() => removeMedicine(med.id)}>Remove</button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        
          <section className="payment-section">
  <h2>Payment Information</h2>
  <div className="payment-type-selector">
    <label>Payment Type:</label>
    <select 
      value={paymentType} 
      onChange={(e) => setPaymentType(e.target.value)}
    >
      <option value="individual">Individual</option>
      <option value="group">Group</option>
    </select>
  </div>
  
  {paymentType === 'individual' && paymentData?.individual && (
    <div className="payment-details">
      <h3>Individual Payment Details</h3>
      <div className="read-only-fields">
        <div>
          <label>Previous Advance:</label>
          <span>{paymentData.individual.previous_advance || 0}</span>
        </div>
        <div>
          <label>Previous Due:</label>
          <span>{paymentData.individual.previous_due || 0}</span>
        </div>
        <div>
          <label>Today's Fee:</label>
          <span>{paymentData.individual.today_fee || 0}</span>
        </div>
        <div>
          <label>Total Before Payment:</label>
          <span>{paymentData.individual.total_before_pay || 0}</span>
        </div>
      </div>
      
      <div className="editable-fields">
        <div>
          <label>Date:</label>
          <input 
            type="date" 
            value={paymentFormData.date || new Date().toISOString().split('T')[0]} 
            onChange={(e) => setPaymentFormData({
              ...paymentFormData,
              date: e.target.value
            })} 
          />
        </div>
        <div>
          <label>Amount to Pay:</label>
          <input 
            type="number" 
            value={paymentFormData.amount_pay} 
            onChange={(e) => setPaymentFormData({
              ...paymentFormData,
              amount_pay: parseFloat(e.target.value) || 0
            })} 
          />
        </div>
        <div>
          <label>Payment Mode:</label>
          <select 
            value={paymentFormData.payment_mode} 
            onChange={(e) => setPaymentFormData({
              ...paymentFormData,
              payment_mode: e.target.value
            })}
          >
            <option value="unpaied">Unpaid</option>
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="upi">UPI</option>
            <option value="bank_transfer">Bank Transfer</option>
          </select>
        </div>
        <div>
          <label>Notes:</label>
          <textarea 
            value={paymentFormData.notes} 
            onChange={(e) => setPaymentFormData({
              ...paymentFormData,
              notes: e.target.value
            })} 
            placeholder="Additional payment notes"
          />
        </div>
      </div>
      
      <div className="read-only-fields">
        <div>
          <label>After Payment Due:</label>
          <span>{paymentData.individual.after_payment_due || 0}</span>
        </div>
        <div>
          <label>Advance Payment:</label>
          <span>{paymentData.individual.advance_payment || 0}</span>
        </div>
      </div>
    </div>
  )}
  
  {paymentType === 'group' && paymentData?.group && (
    <div className="payment-details">
      <h3>Group Payment Details</h3>
      <div className="read-only-fields">
        <div>
          <label>Date:</label>
          <input 
            type="date" 
            value={paymentFormData.date || new Date().toISOString().split('T')[0]} 
            onChange={(e) => setPaymentFormData({
              ...paymentFormData,
              date: e.target.value
            })} 
          />
        </div>
        <div>
          <label>Previous Advance:</label>
          <span>{paymentData.group.previous_advance || 0}</span>
        </div>
        <div>
          <label>Payment Received:</label>
          <span>{paymentData.group.payment_received || 0}</span>
        </div>
        <div>
          <label>Pay for Today:</label>
          <span>{paymentData.group.pay_for_today || 0}</span>
        </div>
        <div>
          <label>Total Advance:</label>
          <span>{paymentData.group.total_advance || 0}</span>
        </div>
      </div>
      <div className="payment-actions">
    {/* <button 
      className="btn-green large" 
      onClick={handlePayFeesClick}
      disabled={isPayingFees || paymentFormData.amount_pay <= 0 || !patientId}
    >
      {isPayingFees ? 'Processing Payment...' : 'Pay Fees'}
    </button> */}
  </div>
    </div>
  )}

  {/* Show loading or empty state if no payment data */}
  {!paymentData?.individual && !paymentData?.group && (
    <div className="payment-loading">
      <p>Loading payment information...</p>
    </div>
  )}
</section>
          <footer className="form-footer">
            <button 
              className="btn-primary large" 
              onClick={handleMedicinePrescriptionSubmit} 
              // disabled={submitting || medicineList.length === 0 || !patientId || rxDays === 0 || loading}
            >
              {submitting ? 'Submitting...' : 'Submit Prescription'}
            </button>
          </footer>
        </div>
      </div>
    </div>




  );
};

export default MedicinePrescriptionForm;