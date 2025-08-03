import { useState, useEffect } from 'react';
import useAPI from '../../../utils/api-manager/Helper/useApi';
import toast from 'react-hot-toast';
const usePatientForm = () => {
  const initialFormData = {
    name: "",
    gender: "",
    contact_no: "",
    date_of_birth: "",
    age: "",
    address_id: "",
    address_display: "",
    family_history: "",
    patient_history: "",
    case_city: "",
    case_no: "",
    opening_balance: "",
    is_nri: false,
    reference_name: "",
    note: "",
    area1: "",
    area2: "",
    pincode: "",
    city: "",
    state: "",
    country: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [showData, setShowData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showFamilyHistoryModal, setShowFamilyHistoryModal] = useState(false);
  const [showDiseaseModal, setShowDiseaseModal] = useState(false);
  const [familyHistoryData, setFamilyHistoryData] = useState({
    member: "", 
    memberName: "", 
    disease: [],
  });
  const { Get, Post , getAPI } = useAPI();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleModal = (modalSetter) => () => modalSetter((prev) => !prev);

  const fetchPatientData = async () => {
    try {
      const response = await Get('patient');
      const data = response.results || response;
      setShowData(data);
    } catch (error) {
      console.error("Error fetching patient data:", error.response?.data || error);
    }
  };

  const updateAddress = (addressId, addressDisplay) => {
    setFormData((prev) => ({
      ...prev,
      address_id: addressId,
      address_display: addressDisplay,
    }));
  };

  const updateFamilyHistory = (historyText) => {
    setFormData((prev) => ({
      ...prev,
      family_history: prev.family_history
        ? `${prev.family_history}; ${historyText}`
        : historyText,
    }));
  };

  const updatePatientHistory = (historyText) => {
    setFormData((prev) => ({
      ...prev,
      patient_history: prev.patient_history
        ? `${prev.patient_history}, ${historyText}`
        : historyText,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const familyHistoryUUIDs = familyHistoryData.disease.map((d) => d.id || d);
  
    const payload = {
      name: formData.name,
      gender: formData.gender,
      contact_no: formData.contact_no,
      date_of_birth: formData.date_of_birth,
      age: formData.age,
      address: formData.address_id,
      family_history: familyHistoryUUIDs.length > 0 ? familyHistoryUUIDs : [],
      patient_history: formData.patient_history,
      case_city: formData.case_city,
      case_no: formData.case_no,
      opening_balance: formData.opening_balance,
      is_nri: formData.is_nri,
      reference_name: formData.reference_name,
      note: formData.note,
    };
  
    try {
      const response = await Post("patient", payload);
  
      if (response.status === 201) {
        toast.success("Patient data saved successfully!");
        setFormData(initialFormData);
        fetchPatientData(); 
      } else {
        toast.error("Failed to save patient data. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting patient data:", error.response?.data || error);
      toast.error("Failed to save patient data: " + JSON.stringify(error.response?.data || error.message));
    }
  };
  
  useEffect(() => {
    fetchPatientData();
  }, []);

  return {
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
    updatePatientHistory,
    handleSubmit,
    Post,
    Get,
    getAPI,
    initialFormData,
  };
};

export default usePatientForm;