import React, { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import toast from 'react-hot-toast';

const CategoryModal = ({ show, onHide, onSave, Post, Get, Patch, getAPI }) => {
  const [categoryName, setCategoryName] = useState('');
  const [dosePerDay, setDosePerDay] = useState('');
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [selectedInstructions, setSelectedInstructions] = useState([]);
  const [categoryInput, setCategoryInput] = useState('');

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [originalDosePerDay, setOriginalDosePerDay] = useState('');


  
  useEffect(() => {
    if (!categoryInput.trim()) {
      setCategories([]);
      return;
    }

    const delaySearch = setTimeout(() => {
      fetchCategories(categoryInput.trim());
    }, 300);

    return () => clearTimeout(delaySearch);
  }, [categoryInput]);

  const fetchCategories = async (query = '') => {
    if (query && query.length < 2) {
      setCategories([]);
      return;
    }

    setSearching(true);
    setError(null);

    try {
      let apiUrl;

      if (query) {

        const cleanQuery = query.replace(/[^a-zA-Z0-9\s\-_]/g, '');

        apiUrl = `${getAPI('medicineCategory')}?search=${encodeURIComponent(cleanQuery)}`;

      } else {

        apiUrl = getAPI('medicineCategory');
      }

      const response = await fetch(apiUrl, {

      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const results = data.results || data.data || data || [];
      setCategories(Array.isArray(results) ? results : []);

    } catch (err) {
      console.error('Error searching categories:', err);
      setError('Failed to search categories. Please try again.');
      setCategories([]);
    } finally {
      setSearching(false);
    }
  };

  const handleCategoryInputChange = (e) => {
    const value = e.target.value;
    setCategoryInput(value);
    setCategoryName(value);

    if (isEditing && selectedCategory && value !== selectedCategory.title) {
      setIsEditing(false);
      setSelectedCategory(null);
      setOriginalDosePerDay('');
    }
  };

  const handleDosePerDayChange = (e) => {
    const value = e.target.value;
    setDosePerDay(value);

    if (selectedCategory && originalDosePerDay && value !== originalDosePerDay) {
      setIsEditing(true);
    }
  };


  const handleSave = async () => {
  if (!categoryName.trim()) {
    toast.error('Category name is required');
    return;
  }

  if (!dosePerDay.trim()) {
    toast.error('Dose per day is required');
    return;
  }

  try {
    setIsLoading(true);

    // If editing an existing category (only dose changed)
    if (isEditing && selectedCategory) {
      const patchPayload = {
        dose_per_day: parseInt(dosePerDay.trim())
      };

      const response = await Patch("medicineCategory", selectedCategory.id, patchPayload);

      if (response.status === 200 || response.status === 204) {
        toast.success("Category updated successfully");
        const updatedCategory = {
          ...selectedCategory,
          dose_per_day: parseInt(dosePerDay.trim())
        };
        onSave(updatedCategory);
        handleClose();
      }
      return;
    }

    // If selected from dropdown and dose matches, no need to call POST
    if (selectedCategory) {
      toast.success("Category selected");
      onSave(selectedCategory); // You may want to update dose here if needed
      handleClose();
      return;
    }

    // Else, it's a new category - do POST
    const payload = {
      title: categoryName.trim(),
      dose_per_day: parseInt(dosePerDay.trim())
    };

    const response = await Post('medicineCategory', payload);

    if (response.status === 201) {
      toast.success("Category added successfully");
      const savedCategory = {
        id: response.data.id || response.data.uuid,
        title: categoryName.trim(),
        dose_per_day: parseInt(dosePerDay.trim())
      };
      onSave(savedCategory);
      handleClose();
    }

  } catch (err) {
    console.error('Error saving category:', err);
    const errorMessage = isEditing ? 'Failed to update category' : 'Failed to save category';
    setError(`${errorMessage}. Please try again.`);
    toast.error(`${errorMessage}. Please try again.`);
  } finally {
    setIsLoading(false);
  }
};

//   const handleSave = async () => {

//     if (!categoryName.trim()) {
//       toast.error('Category name is required');
//       return;
//     }

//     if (!dosePerDay.trim()) {
//       toast.error('Dose per day is required');
//       return;
//     }

//     try {
//       setIsLoading(true);

//       if (isEditing && selectedCategory) {

//         const patchPayload = {
//           dose_per_day: parseInt(dosePerDay.trim())
//         };

//  const response = await  Patch("medicineCategory", selectedCategory.id, patchPayload) 

//         if (response.status === 200 || response.status === 204) {
//           toast.success("Category updated successfully");
//           const updatedCategory = {
//             ...selectedCategory,
//             dose_per_day: parseInt(dosePerDay.trim())
//           };

//           onSave(updatedCategory);
//           handleClose();
//         }
//       } else {

//         const payload = {
//           title: categoryName.trim(),
//           dose_per_day: parseInt(dosePerDay.trim())
//         };

//         const response = await Post('medicineCategory', payload);

//         if (response.status === 201) {
//           toast.success("Category added successfully");
//           const savedCategory = {
//             id: response.data.id || response.data.uuid,
//             title: categoryName.trim(),
//             dose_per_day: parseInt(dosePerDay.trim())
//           };

//           onSave(savedCategory);
//           handleClose();
//         }
//       }
//     } catch (err) {
//       console.error('Error saving category:', err);
//       const errorMessage = isEditing ? 'Failed to update category' : 'Failed to save category';
//       setError(`${errorMessage}. Please try again.`);
//       toast.error(`${errorMessage}. Please try again.`);
//     } finally {
//       setIsLoading(false);
//     }
//   };

  const handleCategorySelect = (category) => {

    const categoryData = {
      id: category.id || category.uuid,
      title: category.title || category.name,
      dose_per_day: category.dose_per_day || category.dosePerDay
    };

    setCategoryName(categoryData.title);
    setCategoryInput(categoryData.title);
    setDosePerDay(categoryData.dose_per_day.toString());

    setSelectedCategory(categoryData);
    setOriginalDosePerDay(categoryData.dose_per_day.toString());
    setIsEditing(false); 

    setCategories([]);

  };

  const handleClose = () => {
    setCategoryName('');
    setCategoryInput('');
    setDosePerDay('');
    setCategories([]);
    setError(null);
    setSelectedCategory(null);
    setIsEditing(false);
    setOriginalDosePerDay('');
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {isEditing ? 'Edit Medicine Category' : 'Set Medicine Category'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <div className="alert alert-danger">{error}</div>}

        {}
        {isEditing && selectedCategory && (
          <div className="alert alert-info">
            <small>
              <i className="fas fa-edit me-1"></i>
              Editing category: <strong>{selectedCategory.title}</strong>
            </small>
          </div>
        )}

        <form className="row g-3">
          <div className="col-md-12">
            <label className="form-label">Category Name *</label>
            <div className="position-relative">
              <input
                type="text"
                className="form-control"
                placeholder="Type to search or add new category"
                value={categoryInput}
                onChange={handleCategoryInputChange}
                required
                disabled={isEditing} 
              />
              {searching && (
                <div className="position-absolute end-0 top-50 translate-middle-y me-3">
                  <div className="spinner-border spinner-border-sm" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              )}
            </div>

            {}
            {categoryInput.trim() && categories.length > 0 && !isEditing && (
              <div className="mt-1" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                <ul className="list-group">
                  {categories.map((category, index) => (
                    <li
                      key={category.id || category.uuid || index}
                      className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                      onClick={() => handleCategorySelect(category)}
                      style={{ cursor: "pointer" }}
                    >
                      <div>
                        <strong>{category.title || category.name}</strong>
                        <small className="text-muted d-block">
                          {category.dose_per_day || category.dosePerDay} doses per day
                        </small>
                      </div>
                      <span className="badge bg-primary">
                        {category.dose_per_day || category.dosePerDay}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {}
            {categoryInput.trim() && !searching && categories.length === 0 && categoryInput.length > 2 && !isEditing && (
              <small className="text-muted">No categories found. </small>
            )}
          </div>

          <div className="col-md-12">
            <label className="form-label">
              Dose Per Day * 
              {isEditing && <small className="text-info ms-1">(Original: {originalDosePerDay})</small>}
            </label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter number of doses per day"
              value={dosePerDay}
              onChange={handleDosePerDayChange}
              required
            />
          </div>
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose} disabled={isLoading}>
          Close
        </Button>
        {isEditing && (
          <Button 
            variant="outline-secondary" 
            onClick={() => {
              setDosePerDay(originalDosePerDay);
              setIsEditing(false);
            }}
            disabled={isLoading}
          >
            Cancel Changes
          </Button>
        )}
        <Button variant="primary" onClick={handleSave} disabled={isLoading}>
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              {isEditing ? 'Updating...' : 'Saving...'}
            </>
          ) : (
            isEditing ? 'Update Category' : 'Save Category'
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CategoryModal;