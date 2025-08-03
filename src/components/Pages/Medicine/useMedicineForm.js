import { useState, useEffect } from 'react';
import useAPI from '../../../utils/api-manager/Helper/useApi';
import toast from 'react-hot-toast';

const useMedicineForm = () => {
  const initialFormData = {
    medicineCode: '',
    companyName: '',
    medicineName: '',
    category: '',
    categoryId: '', 
    specialInstructionId: '', 
    dosePerDay: '',
    doseTitle: '',
    address: '',
    contact: '',
    note: '',
    area1: '',
    area2: '',
    pincode: '',
    city: '',
    state: '',
    country: '',
    companyId: '', 
    addressId: '',
    name: '',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [medicines, setMedicines] = useState([]);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showDoseModal, setShowDoseModal] = useState(false);
  const [showSpecialInstructionModal, setShowSpecialInstructionModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { Get, Post, getAPI, Patch } = useAPI();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'companyName') {
      setFormData(prev => ({ ...prev, name: value }));
    }
  };

  const toggleModal = (modalSetter) => () => modalSetter(prev => !prev);

  const fetchMedicines = async () => {
    try {
      const response = await Get('medicine');
      const data = response.results || response;

      setMedicines(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching medicines:', error.response?.data || error);
      setMedicines([]);
    }
  };

  const updateCompany = (companyData) => {
    setFormData(prev => ({
      ...prev,
      companyName: companyData.companyName || '',
      contact: companyData.contact || '',
      address: companyData.address || '',
      note: companyData.note || '',
      companyId: companyData.id || '', 
      name: companyData.companyName || ''
    }));
  };

  const updateAddress = (addressData) => {
    const addressDetails = `${addressData.area1}, ${addressData.area2}, ${addressData.city}, ${addressData.state}, ${addressData.country}, ${addressData.pincode}`;
    setFormData(prev => ({
      ...prev,
      area1: addressData.area1 || '',
      area2: addressData.area2 || '',
      city: addressData.city || '',
      state: addressData.state || '',
      country: addressData.country || '',
      pincode: addressData.pincode || '',
      addressId: addressData.id || '',
      address: addressDetails
    }));
  };

  const updateCategory = (categoryObj) => {
    setFormData(prev => ({
      ...prev,
      category: categoryObj.title || '',           
      categoryId: categoryObj.id || '',            
      dosePerDay: categoryObj.dose_per_day || ''   
    }));
  };

  const updateSpecialInstruction = (instructionData) => {
    setFormData(prev => ({
      ...prev,
      specialInstruction: instructionData.title || '',
      specialInstructionId: instructionData.id || ''
    }));
  };

  const updateDose = (doseData) => {
    setFormData(prev => ({
      ...prev,
      dosePerDay: doseData.dosePerDay || '',
      doseTitle: doseData.doseTitle || ''
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const missingFields = [];
    if (!formData.medicineCode) missingFields.push("Medicine Code");
    if (!formData.medicineName) missingFields.push("Medicine Name");
    if (!formData.companyId) missingFields.push("Company");
    if (!formData.categoryId) missingFields.push("Category");
    if (!formData.dosePerDay) missingFields.push("Dose Per Day");

    if (missingFields.length > 0) {
      const errorMsg = `Please fill in the following required field(s): ${missingFields.join(', ')}`;
      console.error(errorMsg);
      setError(errorMsg);
      return;
    }

    const medicineData = {
      medicine_code: formData.medicineCode,
      name: formData.medicineName,
      company: formData.companyId,
      category: formData.categoryId,
      special_instruction: formData.specialInstructionId || '',
      // special_instruction: formData.specialInstruction || '', 
      dose_per_day: formData.dosePerDay, 
    };

    console.log('Submitting medicine data:', medicineData); 

    try {
      setIsLoading(true);
      const response = await Post('medicine', medicineData);

      if (response.status === 201) {
        toast.success('Medicine added successfully!');
        setFormData(initialFormData);
        fetchMedicines();
        setError(null);
      } else {
        console.error("Unexpected API response:", response);
        toast.error('Failed to add medicine. Please try again.');
      }
    } catch (error) {
      console.error("Medicine API error:", error?.response?.data || error);
      toast.error('Failed to add medicine: ' + JSON.stringify(error?.response?.data || error.message));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  return {
    formData,
    setFormData,
    medicines,
    showCompanyModal,
    setShowCompanyModal,
    showAddressModal,
    setShowAddressModal,
    showCategoryModal,
    setShowCategoryModal,
    showDoseModal,
    setShowDoseModal,
    showSpecialInstructionModal,
    setShowSpecialInstructionModal,
    isLoading,
    error,
    setError,
    handleChange,
    toggleModal,
    fetchMedicines,
    updateCompany,
    updateAddress,
    updateCategory,
    updateSpecialInstruction,
    updateDose,
    handleSubmit,
    Post,
    Get,
    getAPI,
    Patch,
    initialFormData
  };
};

export default useMedicineForm;