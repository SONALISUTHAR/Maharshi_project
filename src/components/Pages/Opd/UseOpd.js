import { useState, useEffect } from 'react';
import useApi from '../../../utils/api-manager/Helper/useApi'; 

const useOpd = () => {
  const { Get , getAPI , Post} = useApi();

  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isLoadingPatients, setIsLoadingPatients] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [showData, setShowData] = useState([]);
  const [paymentType, setPaymentType] = useState('individual');
const [paymentData, setPaymentData] = useState({
  individual: null,
  group: null
});
const [paymentFormData, setPaymentFormData] = useState({
  date: new Date().toISOString().split('T')[0],
  amount_pay: 0,
  payment_mode: 'unpaied',
  notes: '',
  today_fee: 0
});

// Print prescription modal state
const [printModalState, setPrintModalState] = useState({
  isOpen: false,
  prescriptionData: null,
  isLoading: false
});
  // Add state for patient symptoms
  const [patientSymptoms, setPatientSymptoms] = useState([]);

  const [patientFormData, setPatientFormData] = useState({
    patientName: '',
    gender: '',
    address: '',
    dob: '',
    caseNo: '',
    caseCity: '',
    contactNo: '',
    familyHistory: '',
    pastHistory: '',
  });

  const [clinicalNotesData, setClinicalNotesData] = useState({
    categories: [],
    subCategories: [],
    notes: '',
  });

  const [modalState, setModalState] = useState({
    isOpen: false,
    type: '',
    editingId: null,
    searchTerm: '',
    selectedItems: [],
    isAddFormOpen: false,
    newItem: { name: '', description: '' }
  });

  const [masterData, setMasterData] = useState({
    categories: [
      { id: 1, name: 'Cardiology', description: 'Heart and cardiovascular system' },
      { id: 2, name: 'Neurology', description: 'Brain and nervous system' },
      { id: 3, name: 'Orthopedics', description: 'Bones and joints' },
      { id: 4, name: 'Pediatrics', description: 'Children healthcare' },
      { id: 5, name: 'Dermatology', description: 'Skin conditions' },
    ],
    subCategories: [
      { id: 1, name: 'Hypertension', description: 'High blood pressure', categoryId: 1 },
      { id: 2, name: 'Arrhythmia', description: 'Irregular heartbeat', categoryId: 1 },
      { id: 3, name: 'Heart Attack', description: 'Myocardial infarction', categoryId: 1 },
      { id: 4, name: 'Migraine', description: 'Severe headache', categoryId: 2 },
      { id: 5, name: 'Epilepsy', description: 'Seizure disorder', categoryId: 2 },
      { id: 6, name: 'Stroke', description: 'Brain blood flow interruption', categoryId: 2 },
      { id: 7, name: 'Fracture', description: 'Bone break', categoryId: 3 },
      { id: 8, name: 'Arthritis', description: 'Joint inflammation', categoryId: 3 },
      { id: 9, name: 'Spinal Disorder', description: 'Back and spine issues', categoryId: 3 },
      { id: 10, name: 'Vaccination', description: 'Immunization', categoryId: 4 },
      { id: 11, name: 'Growth Issues', description: 'Development concerns', categoryId: 4 },
      { id: 12, name: 'Childhood Infections', description: 'Common pediatric infections', categoryId: 4 },
      { id: 13, name: 'Eczema', description: 'Skin inflammation', categoryId: 5 },
      { id: 14, name: 'Psoriasis', description: 'Autoimmune skin condition', categoryId: 5 },
      { id: 15, name: 'Acne', description: 'Skin breakouts', categoryId: 5 },
    ]
  });

  const fetchPatientData = async () => {
    try {
      const response = await Get('patient');
      const data = response.results || response;
      setShowData(data);
      setPatients(data);
    } catch (error) {
      console.error("Error fetching patient data:", error.response?.data || error);
    }
  };

  useEffect(() => {
    fetchPatientData();
  }, []);

  const searchPatients = (searchQuery) => {
    if (!searchQuery.trim()) {
      setFilteredPatients([]);
      return;
    }

    const filtered = showData.filter((patient) =>
      patient.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredPatients(filtered);
  };

  // const handlePatientSelect = async (patient) => {
  //   setSelectedPatient(patient);
  //   setSearchTerm(patient.name);
  //   setFilteredPatients([]);

  //   try {
  //     const apiUrl = `${getAPI("getDataForOpd")}?patient_id=${patient.id}`;
  //     const response = await Get(apiUrl);

  //     const data = response?.data || response;
  //     console.log(data)
      
  //     if (data?.patient) {
  //       const fullPatient = data.patient;
  //       setPatientFormData({
  //         patientName: fullPatient.name || '',
  //         gender: fullPatient.gender || '',
  //         address: fullPatient.address_area1 || '',
  //         dob: fullPatient.date_of_birth || '',
  //         caseNo: fullPatient.case_no || '',
  //         caseCity: fullPatient.case_city || '',
  //         contactNo: fullPatient.contact_no || '',
  //         familyHistory: (fullPatient.family_history_member || [])
  //         .map(fm => `${fm.member}: ${fm.diseases.join(', ')}`)
  //         .join('; '),
        
  //         pastHistory: (fullPatient.past_history_disease || []).join(', '),
  //       });
  //     }

  //     // Process and set patient symptoms
  //     if (data?.all_symptoms_to_patient) {
  //       const formattedSymptoms = data.all_symptoms_to_patient.map(symptom => ({
  //         id: symptom.id,
  //         category: symptom.category_title,
  //         categoryId: symptom.category, // Keep the original category ID for reference
  //         subcategories: symptom.subcategories || []
  //       }));
  //       setPatientSymptoms(formattedSymptoms);
  //     } else {
  //       setPatientSymptoms([]);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching detailed patient data:', error);
  //     setSearchError('Failed to load patient details.');
  //     setPatientSymptoms([]);
  //   }
  // };



  const handlePatientSelect = async (patient) => {
    setSelectedPatient(patient);
    setSearchTerm(patient.name);
    setFilteredPatients([]);
  
    try {
      const apiUrl = `${getAPI("getDataForOpd")}?patient_id=${patient.id}`;
      const response = await Get(apiUrl);
  
      const data = response?.data || response;
      console.log(data);
      
      if (data?.patient) {
        const fullPatient = data.patient;
        setPatientFormData({
          patientName: fullPatient.name || '',
          gender: fullPatient.gender || '',
          address: fullPatient.address_area1 || '',
          dob: fullPatient.date_of_birth || '',
          caseNo: fullPatient.case_no || '',
          caseCity: fullPatient.case_city || '',
          contactNo: fullPatient.contact_no || '',
          familyHistory: (fullPatient.family_history_member || [])
            .map(fm => `${fm.member}: ${fm.diseases.join(', ')}`)
            .join('; '),
          pastHistory: (fullPatient.past_history_disease || []).join(', '),
        });
      }
  
      // Process and set patient symptoms
      if (data?.all_symptoms_to_patient) {
        const formattedSymptoms = data.all_symptoms_to_patient.map(symptom => ({
          id: symptom.id,
          category: symptom.category_title,
          categoryId: symptom.category,
          subcategories: symptom.subcategories || []
        }));
        setPatientSymptoms(formattedSymptoms);
      } else {
        setPatientSymptoms([]);
      }
  
      // Set payment data
      if (data?.latest_account) {
        setPaymentData(prev => ({
          ...prev,
          individual: data.latest_account
        }));
        // Initialize today_fee in paymentFormData when API data is loaded
        setPaymentFormData(prev => ({
          ...prev,
          today_fee: data.latest_account.today_fee || 0
        }));
      }
  
      if (data?.latest_group_account) {
        setPaymentData(prev => ({
          ...prev,
          group: data.latest_group_account
        }));
      }
    } catch (error) {
      console.error('Error fetching detailed patient data:', error);
      setSearchError('Failed to load patient details.');
      setPatientSymptoms([]);
    }
  };
  // const handlePaymentSubmit = async (patientId, amount, paymentMode, notes) => {
  //   try {
  //     const paymentPayload = {
  //       patient: patientId,
  //       date: new Date().toISOString().split('T')[0],
  //       amount_pay: amount,
  //       payment_mode: paymentMode,
  //       notes: notes || ''
  //     };
  
  //     const response = await Post('payFees', paymentPayload);
  //     return response;
  //   } catch (error) {
  //     console.error('Error submitting payment:', error);
  //     throw error;
  //   }
  // };


  const handlePaymentSubmit = async (patientId, amount, paymentMode, notes , date) => {
    try {
      // Only submit payment if amount is greater than 0
      if (amount <= 0) {
        console.log('No payment to submit (amount is 0 or negative)');
        return { status: 200, message: 'No payment submitted' };
      }
  
      const paymentPayload = {
        patient: patientId,
        date: new Date().toISOString().split('T')[0],
        amount_pay: amount,
        payment_mode: paymentMode,
        notes: notes || ''
      };

      const response = await Post('payFees', paymentPayload);
      return response;
    } catch (error) {
      console.error('Error submitting payment:', error);
      throw error;
    }
  };

  // Handle medicine prescription submit with print modal
  const handleMedicinePrescriptionSubmit = async (patientId, date = null) => {
    try {
      setPrintModalState(prev => ({ ...prev, isLoading: true }));
      
      const currentDate = date || new Date().toISOString().split('T')[0];
      const apiUrl = `${getAPI("rxPrint")}?patient_id=${patientId}&date=${currentDate}`;
      const response = await Get(apiUrl);
      
      setPrintModalState({
        isOpen: true,
        prescriptionData: response,
        isLoading: false
      });
    } catch (error) {
      console.error('Error fetching prescription data:', error);
      setPrintModalState(prev => ({ ...prev, isLoading: false }));
      alert('Error fetching prescription data');
    }
  };

  // Close print modal
  const closePrintModal = () => {
    setPrintModalState({
      isOpen: false,
      prescriptionData: null,
      isLoading: false
    });
  };
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (!value.trim()) {
      setPatientFormData({
        patientName: '',
        gender: '',
        address: '',
        dob: '',
        caseNo: '',
        caseCity: '',
        contactNo: '',
        familyHistory: '',
        pastHistory: '',
      });
      setSelectedPatient(null);
      setFilteredPatients([]);
      setPatientSymptoms([]); // Clear symptoms when no patient is selected
    } else {
      const timeoutId = setTimeout(() => {
        searchPatients(value);
      }, 300);
      return () => clearTimeout(timeoutId);
    }
  };

  const handlePatientChange = (e) => {
    const { name, value } = e.target;
    setPatientFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePatientSubmit = () => {
    console.log('Patient Form submitted:', patientFormData);
    alert('Patient form submitted successfully!');
  };

  const handleClinicalNotesSubmit = () => {
    console.log('Clinical Notes submitted:', clinicalNotesData);
    alert('Clinical notes submitted successfully!');
  };

  const openModal = (type, rowId = null) => {
    setModalState(prev => ({
      ...prev,
      isOpen: true,
      type,
      editingId: rowId,
      searchTerm: '',
      isAddFormOpen: false,
      newItem: { name: '', description: '' },
      selectedItems: type === 'category'
        ? rowId
          ? clinicalNotesData.categories.filter(cat => cat.id === rowId)
          : [...clinicalNotesData.categories]
        : rowId
          ? clinicalNotesData.subCategories.filter(sub => sub.categoryId === rowId)
          : [...clinicalNotesData.subCategories]
    }));
  };

  const closeModal = () => {
    setModalState(prev => ({
      ...prev,
      isOpen: false,
      type: '',
      editingId: null,
      searchTerm: '',
      selectedItems: [],
      isAddFormOpen: false,
      newItem: { name: '', description: '' }
    }));
  };

  const handleModalSearch = (e) => {
    setModalState(prev => ({ ...prev, searchTerm: e.target.value }));
  };

  const toggleSelection = (item) => {
    setModalState(prev => ({
      ...prev,
      selectedItems: prev.selectedItems.some(i => i.id === item.id)
        ? prev.selectedItems.filter(i => i.id !== item.id)
        : [...prev.selectedItems, item]
    }));
  };

  const submitModalSelection = () => {
    if (modalState.type === 'category') {
      if (modalState.editingId) {
        setClinicalNotesData(prev => ({
          ...prev,
          categories: prev.categories.map(cat =>
            cat.id === modalState.editingId ? modalState.selectedItems[0] : cat
          )
        }));
      } else {
        const selectedCategoryIds = modalState.selectedItems.map(cat => cat.id);
        const relatedSubCategories = masterData.subCategories.filter(subCat =>
          selectedCategoryIds.includes(subCat.categoryId)
        );

        setClinicalNotesData(prev => ({
          ...prev,
          categories: [...modalState.selectedItems],
          subCategories: relatedSubCategories
        }));
      }
    } else {
      if (modalState.editingId) {
        setClinicalNotesData(prev => ({
          ...prev,
          subCategories: [
            ...prev.subCategories.filter(sub => sub.categoryId !== modalState.editingId),
            ...modalState.selectedItems
          ]
        }));
      } else {
        setClinicalNotesData(prev => ({
          ...prev,
          subCategories: [...modalState.selectedItems]
        }));
      }
    }
    closeModal();
  };

  const getFilteredItems = () => {
    const items = modalState.type === 'category' ? masterData.categories : masterData.subCategories;
    let filteredItems = items.filter(item =>
      item.name.toLowerCase().includes(modalState.searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(modalState.searchTerm.toLowerCase())
    );

    if (modalState.type === 'subcategory') {
      if (modalState.editingId) {
        filteredItems = filteredItems.filter(item => item.categoryId === modalState.editingId);
      } else if (clinicalNotesData.categories.length > 0) {
        const selectedCategoryIds = clinicalNotesData.categories.map(cat => cat.id);
        filteredItems = filteredItems.filter(item =>
          selectedCategoryIds.includes(item.categoryId)
        );
      }
    }

    return filteredItems;
  };

  const handleAddNewItem = () => {
    if (modalState.newItem.name.trim() === '') return;

    const newItem = {
      id: Date.now(),
      name: modalState.newItem.name.trim(),
      description: modalState.newItem.description.trim()
    };

    if (modalState.type === 'category') {
      setMasterData(prev => ({
        ...prev,
        categories: [...prev.categories, newItem]
      }));
    } else {
      const categoryId = modalState.editingId ||
        (clinicalNotesData.categories.length > 0 ? clinicalNotesData.categories[0].id : null);
      newItem.categoryId = categoryId;
      setMasterData(prev => ({
        ...prev,
        subCategories: [...prev.subCategories, newItem]
      }));
    }

    setModalState(prev => ({
      ...prev,
      newItem: { name: '', description: '' },
      isAddFormOpen: false
    }));
    alert(`${modalState.type === 'category' ? 'Category' : 'Sub-category'} added successfully!`);
  };

  const removeCategory = (categoryId) => {
    setClinicalNotesData(prev => ({
      ...prev,
      categories: prev.categories.filter(cat => cat.id !== categoryId),
      subCategories: prev.subCategories.filter(sub => sub.categoryId !== categoryId)
    }));
  };

  const addNewRow = () => {
    openModal('category');
  };

  const filteredItems = getFilteredItems();
  const hasSearchResults = filteredItems.length > 0;

  return {
    searchTerm,
    patientFormData,
    clinicalNotesData,
    modalState,
    filteredItems,
    hasSearchResults,
    patients,
    filteredPatients,
    selectedPatient,
    isLoadingPatients,
    searchError,
    patientSymptoms, // Add this to the return object
    handleSearchChange,
    handlePatientChange,
    handlePatientSubmit,
    handleClinicalNotesSubmit,
    handlePatientSelect,
    fetchPatientData,
    openModal,
    closeModal,
    paymentType, // Add this
    paymentData, // Add this
    paymentFormData, // Add this
    setPaymentType, // Add this
    setPaymentFormData, // Add this
    handlePaymentSubmit, // Add this
    handleModalSearch,
    toggleSelection,
    submitModalSelection,
    handleAddNewItem,
    removeCategory,
    addNewRow,
    setModalState,
    setPatientSymptoms, // Add this to allow updates from ClinicalNotes component
    printModalState, // Add print modal state
    handleMedicinePrescriptionSubmit, // Add prescription submit handler
    closePrintModal, // Add close print modal handler
    Get,
    Post
  };
};

export default useOpd;