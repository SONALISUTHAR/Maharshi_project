import React, { useState, useEffect } from 'react';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import toast from 'react-hot-toast';
import useAPI from '../../../utils/api-manager/Helper/useApi';
import DiagnosisModal from './Diagnosis';

const ClinicalNotes = ({
  selectedPatient,
  patientSymptoms, // Add this prop
  setPatientSymptoms // Add this prop to update symptoms
}) => {
  const [diagnosisList, setDiagnosisList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [categoryTitle, setCategoryTitle] = useState("");
  const [categories, setCategories] = useState([]);
  const [searchingCategories, setSearchingCategories] = useState(false);
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [newSubCategory, setNewSubCategory] = useState("");
  const [savedSymptoms, setSavedSymptoms] = useState([]);

  const { Get, Post, Delete } = useAPI();

  // Update savedSymptoms when patientSymptoms changes
  useEffect(() => {
    if (patientSymptoms && Array.isArray(patientSymptoms)) {
      setSavedSymptoms(patientSymptoms);
    } else {
      setSavedSymptoms([]);
    }
  }, [patientSymptoms]);

  const styles = {
    form: {
      border: '1px solid #ccc',
      padding: '25px',
      borderRadius: '8px',
      maxWidth: '1200px',
      backgroundColor: '#f5f7fa',
      marginBottom: '30px',
      margin: '0 auto',
    },
    formTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: '#333',
      borderBottom: '2px solid #1976d2',
      paddingBottom: '10px',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px',
    },
    tableHeader: {
      backgroundColor: '#f0f0f0',
      fontWeight: 'bold',
    },
    tableCell: {
      border: '1px solid #ccc',
      padding: '12px',
      verticalAlign: 'top',
    },
    actionButton: {
      padding: '5px 10px',
      margin: '2px',
      fontSize: '12px',
      borderRadius: '3px',
      cursor: 'pointer',
      border: '1px solid #ccc',
    },
    editButton: {
      backgroundColor: '#2196f3',
      color: '#fff',
      border: '1px solid #2196f3',
    },
    removeButton: {
      backgroundColor: '#f44336',
      color: '#fff',
      border: '1px solid #f44336',
    },
    addButton: {
      backgroundColor: '#4caf50',
      color: '#fff',
      border: '1px solid #4caf50',
      padding: '10px 20px',
      marginBottom: '10px',
    },
    emptyState: {
      textAlign: 'center',
      color: '#666',
      padding: '40px',
      fontStyle: 'italic',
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
    },
    diagnosisContainer: {
      marginTop: '40px',
      paddingTop: '20px',
      borderTop: '2px solid #ccc',
    },
    diagnosisInput: {
      padding: '10px',
      width: '100%',
      marginBottom: '10px',
      fontSize: '16px',
      borderRadius: '4px',
      border: '1px solid #ccc',
    },
    diagnosisAddButton: {
      padding: '10px 20px',
      fontSize: '14px',
      backgroundColor: '#4caf50',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      marginBottom: '20px',
    },
    diagnosisList: {
      listStyleType: 'disc',
      paddingLeft: '20px',
      color: '#333',
    },
    diagnosisListItem: {
      marginBottom: '8px',
    },
    selectedCategory: {
      backgroundColor: '#e3f2fd',
      padding: '15px',
      borderRadius: '5px',
      marginBottom: '20px',
    },
    subCategoryItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px',
      borderBottom: '1px solid #eee',
    },
    subCategoryInputContainer: {
      display: 'flex',
      marginTop: '10px',
    },
    subCategoryInput: {
      flex: 1,
      padding: '8px',
      borderRadius: '4px',
      border: '1px solid #ccc',
    },
    subCategoryAddButton: {
      marginLeft: '10px',
      padding: '8px 15px',
      backgroundColor: '#4caf50',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
    },
    symptomsTableContainer: {
      marginTop: '20px',
      marginBottom: '20px',
    },
    symptomsTableTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '15px',
      color: '#333',
    },
    subcategoriesList: {
      listStyleType: 'disc',
      paddingLeft: '20px',
      margin: '0',
    },
    subcategoriesListItem: {
      marginBottom: '3px',
    }
  };

  const handleAddDiagnosis = () => {
    setShowModal(true);
  };

  const handleModalSave = (diagnosis) => {
    setDiagnosisList(prev => [...prev, diagnosis]);
    setShowModal(false);
  };

  const fetchCategories = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setCategories([]);
      setCategoryList([]);
      return;
    }

    setSearchingCategories(true);
    try {
      const response = await Get("symptoms", { search: searchTerm });
      const data = response.results || response;
      setCategories(data);
      setCategoryList(data.map(category => category.category));
    } catch (error) {
      console.error("Error fetching categories:", error.response?.data || error);
      setCategories([]);
      setCategoryList([]);
    } finally {
      setSearchingCategories(false);
    }
  };

  const handleDeleteDiagnosis = async (diagnosis, index) => {
    if (!diagnosis?.id) {
      setDiagnosisList(prev => prev.filter((_, i) => i !== index));
      return;
    }

    try {
      await Delete("diagnosis", diagnosis.id);
      toast.success("Diagnosis deleted.");
      setDiagnosisList(prev => prev.filter(d => d.id !== diagnosis.id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete diagnosis.");
    }
  };

  const handleCategoryInputChange = (e) => {
    const value = e.target.value;
    setCategoryTitle(value);
    fetchCategories(value);
  };


const handleCategorySave = async () => {
  const categoryToSave = categoryTitle.trim();
  if (!categoryToSave) {
    toast.info("Please enter a category name.");
    return;
  }

  // Check if it already exists in the search results
  const existingCategory = categories.find(cat => cat.category.toLowerCase() === categoryToSave.toLowerCase());

  if (existingCategory) {
    // Select existing instead of POSTing
    selectCategory(existingCategory);
    toast.success(`Selected existing category "${existingCategory.category}"`);
    return;
  }

  // Create new category with POST
  try {
    const requestData = { category: categoryToSave, subcategories: [] };
    const response = await Post('symptoms', requestData);

    if (response.status === 201 || response.status === 200) {
      const newCategory = response.data || response;
      toast.success("Category created successfully!");

      setCategoryTitle("");
      setCategories([...categories, newCategory]);
      setCategoryList([...categoryList, categoryToSave]);
      setSelectedCategory(newCategory);
      setSelectedSubCategories([]);
    } else {
      toast.error("Failed to save category. Please try again.");
    }
  } catch (error) {
    console.error("Error saving category:", error.response?.data || error);
    toast.error("An error occurred while saving the category.");
  }
};




  // const handleCategorySave = async () => {
  //   const categoryToSave = categoryTitle.trim();

  //   if (!categoryToSave) {
  //     toast.info("Please enter a category name.");
  //     return;
  //   }

  //   try {
  //     const requestData = { category: categoryToSave, subcategories: [] };
  //     const response = await Post('symptoms', requestData);

  //     if (response.status === 201 || response.status === 200) {
  //       toast.success("Category saved successfully!");
  //       const newCategory = response.data || response;
  //       setCategoryTitle("");
  //       setCategories([...categories, newCategory]);
  //       setCategoryList([...categoryList, categoryToSave]);
  //       setSelectedCategory(newCategory);
  //       setSelectedSubCategories([]);
  //     } else {
  //       toast.error("Failed to save category. Please try again.");
  //     }
  //   } catch (error) {
  //     console.error("Error saving category:", error.response?.data || error);
  //     toast.error("An error occurred while saving the category.");
  //   }
  // };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setSelectedSubCategories(category.subcategories || []);
    setCategoryTitle("");
    setCategories([]);
    setCategoryList([]);
  };

  const toggleSubCategory = (sub) => {
    if (selectedSubCategories.includes(sub)) {
      setSelectedSubCategories(selectedSubCategories.filter(s => s !== sub));
    } else {
      setSelectedSubCategories([...selectedSubCategories, sub]);
    }
  };

  // const handleAddSubCategory = async () => {
  //   const trimmedSubCategory = newSubCategory.trim();

  //   if (!trimmedSubCategory) {
  //     toast.info("Please enter a sub-category name.");
  //     return;
  //   }

  //   if (!selectedCategory) {
  //     toast.error("Please select a category first.");
  //     return;
  //   }

  //   try {
  //     const payload = {
  //       category: selectedCategory.id,
  //       subcategories: [trimmedSubCategory]
  //     };

  //     const response = await Post('symptoms', payload);

  //     if (response.status === 200 || response.status === 201) {
  //       toast.success("Sub-category added successfully!");

  //       const updatedSubcategories = [...(selectedCategory.subcategories || []), trimmedSubCategory];
  //       const updatedCategory = {
  //         ...selectedCategory,
  //         subcategories: updatedSubcategories
  //       };

  //       setSelectedCategory(updatedCategory);
  //       setSelectedSubCategories([...selectedSubCategories, trimmedSubCategory]);
  //       setNewSubCategory("");

  //       setCategories(prev => prev.map(cat =>
  //         cat.id === selectedCategory.id ? updatedCategory : cat
  //       ));
  //     } else {
  //       toast.error("Failed to add sub-category.");
  //     }
  //   } catch (error) {
  //     console.error("Error adding sub-category:", error.response?.data || error);

  //     if (error.response?.data?.category && error.response.data.category.includes("already exists")) {
  //       toast.error("This sub-category already exists. Please choose a different name.");
  //     } else {
  //       toast.error("Error while saving sub-category.");
  //     }
  //   }
  // };






  const handleAddSubCategory = async () => {
  const trimmedSubCategory = newSubCategory.trim();

  if (!trimmedSubCategory) {
    toast.info("Please enter a sub-category name.");
    return;
  }

  if (!selectedCategory) {
    toast.error("Please select a category first.");
    return;
  }

  // Don't allow duplicates
  if (selectedCategory.subcategories?.includes(trimmedSubCategory)) {
    toast.error("This sub-category already exists.");
    return;
  }

  try {
    const updatedSubcategories = [...(selectedCategory.subcategories || []), trimmedSubCategory];

    // PATCH the category with updated subcategories
    const payload = { subcategories: updatedSubcategories };

    const response = await Post(`symptoms/${selectedCategory.id}/`, payload, { method: 'PATCH' });

    if (response.status === 200 || response.status === 201) {
      toast.success("Sub-category added successfully!");

      const updatedCategory = {
        ...selectedCategory,
        subcategories: updatedSubcategories
      };

      setSelectedCategory(updatedCategory);
      setSelectedSubCategories(updatedSubcategories);
      setNewSubCategory("");

      setCategories(prev =>
        prev.map(cat => (cat.id === updatedCategory.id ? updatedCategory : cat))
      );
    } else {
      toast.error("Failed to update category.");
    }
  } catch (error) {
    console.error("Error patching sub-category:", error.response?.data || error);
    toast.error("Error updating sub-category.");
  }
};

  const handleSubmitSymptoms = async () => {
    if (!selectedCategory) {
      toast.error("Please select a category.");
      return;
    }

    if (selectedSubCategories.length === 0) {
      toast.error("Please select at least one sub-category.");
      return;
    }

    try {
      const payload = {
        patient: selectedPatient.id,
        category: selectedCategory.id,
        subcategories: selectedSubCategories
      };

      console.log("Payload being sent:", payload);

      const response = await Post('symptomsToPatient', payload);

      if (response.status === 201 || response.status === 200) {
        toast.success("Symptoms saved successfully!");

        const newSymptom = {
          id: response.data?.id || Date.now(),
          category: selectedCategory.category,
          categoryId: selectedCategory.id,
          subcategories: [...selectedSubCategories]
        };
        
        // Update both local state and the parent component state
        const updatedSymptoms = [...savedSymptoms, newSymptom];
        setSavedSymptoms(updatedSymptoms);
        if (setPatientSymptoms) {
          setPatientSymptoms(updatedSymptoms);
        }

        setSelectedCategory(null);
        setCategoryTitle("");
        setShowCategoryModal(false);
        setSelectedSubCategories([]);
        setNewSubCategory("");
      } else {
        toast.error("Failed to save symptoms.");
      }
    } catch (error) {
      console.error("Error saving symptoms:", error.response?.data || error);
      toast.error("Error saving symptoms.");
    }
  };

  const handleRemoveSymptom = async (symptomId) => {
    try {
      // Try to delete from the server if it has a valid ID (not a timestamp-based local ID)
      if (typeof symptomId === 'string' && symptomId.length > 10) {
        await Delete('symptomsToPatient', symptomId);
      }
      
      const updatedSymptoms = savedSymptoms.filter(symptom => symptom.id !== symptomId);
      setSavedSymptoms(updatedSymptoms);
      if (setPatientSymptoms) {
        setPatientSymptoms(updatedSymptoms);
      }
      toast.success("Symptom removed successfully!");
    } catch (error) {
      console.error("Error removing symptom:", error);
      // Still remove from local state even if server deletion fails
      const updatedSymptoms = savedSymptoms.filter(symptom => symptom.id !== symptomId);
      setSavedSymptoms(updatedSymptoms);
      if (setPatientSymptoms) {
        setPatientSymptoms(updatedSymptoms);
      }
      toast.success("Symptom removed successfully!");
    }
  };

  const handleModalClose = () => {
    setShowCategoryModal(false);
    setSelectedCategory(null);
    setSelectedSubCategories([]);
    setCategoryTitle("");
    setCategories([]);
    setCategoryList([]);
    setNewSubCategory("");
  };

  return (
    <div style={styles.form}>
      <h2 style={styles.formTitle}>Clinical Notes</h2>

      <button
        style={{ ...styles.actionButton, ...styles.addButton }}
        onClick={() => setShowCategoryModal(true)}
      >
        + Add New Symptoms Category
      </button>

      {/* Patient Symptoms Table */}
      <div style={styles.symptomsTableContainer}>
        <h3 style={styles.symptomsTableTitle}>Patient Symptoms</h3>
        {savedSymptoms.length === 0 ? (
          <div style={styles.emptyState}>
            No symptoms recorded yet. Click "Add New Symptoms Category" to get started.
          </div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.tableCell}>Category</th>
                <th style={styles.tableCell}>Sub-categories</th>
                <th style={styles.tableCell}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {savedSymptoms.map((symptom) => (
                <tr key={symptom.id}>
                  <td style={styles.tableCell}>{symptom.category}</td>
                  <td style={styles.tableCell}>
                    <ul style={styles.subcategoriesList}>
                      {symptom.subcategories.map((sub, index) => (
                        <li key={index} style={styles.subcategoriesListItem}>{sub}</li>
                      ))}
                    </ul>
                  </td>
                  <td style={styles.tableCell}>
                    <button
                      style={{ ...styles.actionButton, ...styles.removeButton }}
                      onClick={() => handleRemoveSymptom(symptom.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedCategory && (
        <div style={styles.selectedCategory}>
          <h4>Selected Category: {selectedCategory.category}</h4>
          <h5>Selected Sub-categories:</h5>
          <ul>
            {selectedSubCategories.map((sub, index) => (
              <li key={index} style={styles.subCategoryItem}>{sub}</li>
            ))}
          </ul>
          <button
            onClick={handleSubmitSymptoms}
            style={styles.submitButton}
            disabled={!selectedSubCategories.length || !selectedPatient}
          >
            Save Symptoms for Patient
          </button>
        </div>
      )}

      {/* Category Modal */}
      <Modal show={showCategoryModal} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Symptoms Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form>
            <div className="mb-3">
              <label className="form-label">Title / Search Category</label>
              <div className="d-flex">
                <input
                  type="text"
                  className="form-control"
                  value={categoryTitle}
                  onChange={handleCategoryInputChange}
                  placeholder="Type to search or add new category"
                />
                {categoryTitle && !categoryList.includes(categoryTitle) && (
                  <button
                    type="button"
                    className="btn btn-primary ms-2"
                    onClick={handleCategorySave}
                  >
                    Add
                  </button>
                )}
              </div>
            </div>

            {categoryTitle.trim() && !selectedCategory && (
              <div className="mb-3">
                {searchingCategories ? (
                  <div className="list-group-item">Searching...</div>
                ) : categories.length > 0 ? (
                  <div className="list-group">
                    <div className="text-muted small mb-2">Search Results:</div>
                    {categories.map((category) => (
                      <button
                        type="button"
                        key={category.id}
                        className="list-group-item list-group-item-action"
                        onClick={() => selectCategory(category)}
                      >
                        {category.category}
                        {category.subcategories?.length > 0 && (
                          <span className="badge bg-secondary ms-2">
                            {category.subcategories.length} sub-categories
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-muted">
                    No existing categories found. You can add "{categoryTitle}" as a new category.
                  </div>
                )}
              </div>
            )}

            {/* Sub-categories selection */}
            {selectedCategory && (
              <div className="mt-3">
                <h6>Sub-categories for "{selectedCategory.category}":</h6>
                {selectedCategory.subcategories && selectedCategory.subcategories.length > 0 ? (
                  selectedCategory.subcategories.map((sub, index) => (
                    <div key={index} className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={selectedSubCategories.includes(sub)}
                        onChange={() => toggleSubCategory(sub)}
                        id={`sub-${index}`}
                      />
                      <label className="form-check-label" htmlFor={`sub-${index}`}>
                        {sub}
                      </label>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">No sub-categories found for this category.</p>
                )}

                <div className="d-flex mt-3">
                  <input
                    type="text"
                    className="form-control"
                    value={newSubCategory}
                    onChange={(e) => setNewSubCategory(e.target.value)}
                    placeholder="Add new sub-category"
                  />
                  <button
                    type="button"
                    className="btn btn-success ms-2"
                    onClick={handleAddSubCategory}
                  >
                    Add
                  </button>
                </div>
              </div>
            )}
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmitSymptoms}
            disabled={!selectedCategory || selectedSubCategories.length === 0 || !selectedPatient}
          >
            Save to Patient
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Diagnosis Section */}
      <div style={styles.diagnosisContainer}>
        <h2 style={styles.formTitle}>Diagnosis Form</h2>

        <button onClick={handleAddDiagnosis} style={styles.addButton}>
          Add Diagnosis
        </button>

        <ul style={styles.diagnosisList}>
          {diagnosisList.map((diag, index) => (
            <li key={index} style={styles.diagnosisListItem}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span>{typeof diag === 'string' ? diag : diag.title}</span>
                <button
                  onClick={() => handleDeleteDiagnosis(diag, index)}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: 'red',
                    cursor: 'pointer',
                    marginLeft: '10px'
                  }}
                  title="Delete Diagnosis"
                >
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>

        <DiagnosisModal
          show={showModal}
          onHide={() => setShowModal(false)}
          onSave={handleModalSave}
          Get={Get}
          Post={Post}
        />
      </div>
    </div>
  );
};

export default ClinicalNotes;