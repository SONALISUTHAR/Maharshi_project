import React, { useState, useEffect } from 'react';
import useMedicineForm from './useMedicineForm';
import CompanyModal from './CompanyModal';
import CategoryModal from './CategoryModal';
import SpecialInstructionModal from './SpecialInstructionModal';
import Table from "../../ReusebleTable/Table";
import { Pill, Building2, FileText, PackageSearch, Syringe, ClipboardList, Loader2 } from 'lucide-react';
import './AddMedicineForm.css'; 
import toast from 'react-hot-toast';

const AddMedicineForm = () => {
  const {
    formData,
    medicines,
    showCompanyModal,
    setShowCompanyModal,
    showCategoryModal,
    setShowCategoryModal,
    showSpecialInstructionModal,
    setShowSpecialInstructionModal,
    setFormData,
    isLoading,
    error,
    handleChange,
    updateCompany,
    updateCategory,
    updateSpecialInstruction,
    handleSubmit,
    Post,
    Get, 
    getAPI, 
    Patch
  } = useMedicineForm();

  const [selectedInstructions, setSelectedInstructions] = useState([]);

  const columns = [
    { field: "medicine_code", header: "Medicine Code" },
    { field: "name", header: "Medicine Name" },
    { field: "company_name", header: "Company" },
    { field: "category_title", header: "Category" },
    { field: "dose_per_day", header: "Dose/Day" },
    { field: "instruction_title", header: "Instructions" },
  ];

  const handleCompanyModalSave = (companyData) => {
    updateCompany(companyData);
    setShowCompanyModal(false);
  };

  const handleCategoryModalSave = (categoryData) => {
    updateCategory({
      title: categoryData.title,
      dose_per_day: categoryData.dose_per_day,
      id: categoryData.id
    });
    setShowCategoryModal(false);

    setFormData(prev => ({
      ...prev,
      dosePerDay: categoryData.dose_per_day
    }));
  };
const handleSpecialInstructionModalSave = (instruction) => {
  if (!instruction || !instruction.id || !instruction.title) {
    toast.error("Invalid instruction selected.");
    return;
  }

  setFormData(prev => ({
    ...prev,
    specialInstruction: instruction.title,
    specialInstructionId: instruction.id // ✅ Just one UUID string
  }));

  setSelectedInstructions([instruction]); // For display only
  setShowSpecialInstructionModal(false);
};

  useEffect(() => {
    if (formData.specialInstruction === '') {
      setSelectedInstructions([]);
    }
  }, [formData.specialInstruction]);

  return (
    <div className="form-container">
      <div className="max-width">
        <div className="card">
          <div className="card-header">
            <h1><Pill className="icon" /> Add Medicine Form</h1>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit} className="grid-3">
            <div className="form-group">
              <label><FileText className="icon-small" /> Medicine Code</label>
              <input
                type="number"
                name="medicineCode"
                value={formData.medicineCode}
                onChange={handleChange}
                placeholder="Enter medicine code"
                required
              />
            </div>

            <div className="form-group">
              <label><Building2 className="icon-small" /> Company</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onClick={() => setShowCompanyModal(true)}
                placeholder="Click to add company"
                readOnly
                required
              />
            </div>

            <div className="form-group">
              <label><FileText className="icon-small" /> Medicine Name</label>
              <input
                type="text"
                name="medicineName"
                value={formData.medicineName}
                onChange={handleChange}
                placeholder="Enter medicine name"
                required
              />
            </div>

            <div className="form-group">
              <label><PackageSearch className="icon-small" /> Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onClick={() => setShowCategoryModal(true)}
                placeholder="Click to set category"
                readOnly
                required
              />
            </div>

            <div className="form-group">
              <label><Syringe className="icon-small" /> Dose Per Day</label>
              <input
                type="number"
                name="dosePerDay"
                value={formData.dosePerDay}
                readOnly
                placeholder="Auto-set from category"
                className="readonly-field"
              />
            </div>

            <div className="form-group">
              <label><ClipboardList className="icon-small" /> Special Instruction</label>
              <input
                type="text"
                name="specialInstruction"
                value={formData.specialInstruction}
                readOnly
                onClick={() => setShowSpecialInstructionModal(true)}
                placeholder="Click to add instruction"
              />
              {selectedInstructions.length > 0 && (
                <div className="mt-2">
                  <small className="text-muted">
                    Selected: {selectedInstructions.map(inst => inst.title).join(', ')}
                  </small>
                </div>
              )}
            </div>

            <div className="col-span-3 text-end">
              <button type="submit" className="btn-primary large" disabled={isLoading}>
                {isLoading ? <Loader2 className="icon-small animate-spin" /> : 'Add Medicine'}
              </button>
            </div>
          </form>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Medicine List</h2>
          </div>
          <div className="table-container">
            <Table
              data={medicines}
              showFooter={false}
              columns={columns}
              showAction={true}
            />
          </div>
        </div>
      </div>

      <CompanyModal
        show={showCompanyModal}
        onHide={() => setShowCompanyModal(false)}
        onSave={handleCompanyModalSave}
        formData={formData}
        handleChange={handleChange}
        Post={Post}
        Get={Get}
        getAPI={getAPI}
      />
      <CategoryModal
        show={showCategoryModal}
        onHide={() => setShowCategoryModal(false)}
        onSave={handleCategoryModalSave}
        formData={formData}
        handleChange={handleChange}
        Post={Post}
        Get={Get}
        Patch={Patch}
        getAPI={getAPI}
      />
      <SpecialInstructionModal
        show={showSpecialInstructionModal}
        onHide={() => setShowSpecialInstructionModal(false)}
        onSave={handleSpecialInstructionModalSave}
        Post={Post}
        Get={Get}
        getAPI={getAPI}
        initialSelectedInstructions={selectedInstructions}
      />
    </div>
  );
};

export default AddMedicineForm;