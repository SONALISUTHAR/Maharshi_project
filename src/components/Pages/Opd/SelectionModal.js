import React from 'react';

const SelectionModal = ({
  modalState,
  filteredItems,
  hasSearchResults,
  closeModal,
  handleModalSearch,
  toggleSelection,
  submitModalSelection,
  setModalState,
  handleAddNewItem,
  clinicalNotesData
}) => {
  const styles = {
    modalOverlay: {
      position: 'fixed',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: '1000',
    },
    modal: {
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '8px',
      width: '90%',
      maxWidth: '600px',
      maxHeight: '80vh',
      overflow: 'auto',
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px',
      borderBottom: '1px solid #eee',
      paddingBottom: '10px',
    },
    modalTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      margin: '0',
    },
    closeButton: {
      background: 'none',
      border: 'none',
      fontSize: '20px',
      cursor: 'pointer',
      color: '#666',
    },
    modalSearchInput: {
      width: '100%',
      padding: '10px',
      fontSize: '14px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      marginBottom: '15px',
    },
    itemList: {
      maxHeight: '300px',
      overflowY: 'auto',
      marginBottom: '20px',
    },
    item: {
      padding: '12px',
      cursor: 'pointer',
      borderRadius: '4px',
      marginBottom: '8px',
      border: '1px solid #eee',
    },
    selectedItem: {
      backgroundColor: '#e3f2fd',
      borderColor: '#1976d2',
    },
    unselectedItem: {
      backgroundColor: '#fff',
    },
    itemName: {
      fontWeight: 'bold',
      marginBottom: '4px',
    },
    itemDescription: {
      fontSize: '12px',
      color: '#666',
    },
    noResults: {
      textAlign: 'center',
      color: '#666',
      padding: '20px',
    },
    addFormButton: {
      width: '100%',
      padding: '10px',
      backgroundColor: '#4caf50',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      marginBottom: '15px',
    },
    addForm: {
      backgroundColor: '#f9f9f9',
      padding: '15px',
      borderRadius: '4px',
      marginBottom: '15px',
    },
    addFormInput: {
      width: '100%',
      padding: '8px',
      fontSize: '14px',
      border: '1px solid #ccc',
      borderRadius: '4px',
      marginBottom: '10px',
    },
    addFormButtons: {
      display: 'flex',
      gap: '10px',
    },
    modalActions: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '10px',
      borderTop: '1px solid #eee',
      paddingTop: '15px',
    },
    modalButton: {
      padding: '8px 16px',
      fontSize: '14px',
      borderRadius: '4px',
      cursor: 'pointer',
      border: '1px solid #ccc',
    },
    primaryButton: {
      backgroundColor: '#1976d2',
      color: '#fff',
      border: '1px solid #1976d2',
    },
    secondaryButton: {
      backgroundColor: '#fff',
      color: '#666',
    },
    successButton: {
      backgroundColor: '#4caf50',
      color: '#fff',
      border: '1px solid #4caf50',
    }
  };

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modal}>
        <div style={styles.modalHeader}>
          <h3 style={styles.modalTitle}>
            {modalState.editingId ? 'Edit' : 'Select'} {modalState.type === 'category' ? 'Category' : 'Sub-Categories'}
            {modalState.editingId && modalState.type === 'category' && 
              ` for ${clinicalNotesData.categories.find(c => c.id === modalState.editingId)?.name}`
            }
          </h3>
          <button 
            style={styles.closeButton}
            onClick={closeModal}
          >
            ×
          </button>
        </div>
        
        <input
          type="text"
          placeholder={`Search ${modalState.type === 'category' ? 'categories' : 'sub-categories'}...`}
          value={modalState.searchTerm}
          onChange={handleModalSearch}
          style={styles.modalSearchInput}
        />

        {modalState.type === 'subcategory' && !modalState.editingId && clinicalNotesData.categories.length === 0 && (
          <div style={styles.noResults}>
            <p>Please add categories first to manage sub-categories</p>
          </div>
        )}

        {!hasSearchResults && modalState.searchTerm && (
          <div style={styles.noResults}>
            <p>No {modalState.type === 'category' ? 'categories' : 'sub-categories'} found matching "{modalState.searchTerm}"</p>
            <button 
              style={styles.addFormButton}
              onClick={() => setModalState(prev => ({ ...prev, isAddFormOpen: true }))}
            >
              + Add New {modalState.type === 'category' ? 'Category' : 'Sub-Category'}
            </button>
          </div>
        )}

        {!modalState.isAddFormOpen && hasSearchResults && (
          <button 
            style={styles.addFormButton}
            onClick={() => setModalState(prev => ({ ...prev, isAddFormOpen: true }))}
          >
            + Add New {modalState.type === 'category' ? 'Category' : 'Sub-Category'}
          </button>
        )}

        {modalState.isAddFormOpen && (
          <div style={styles.addForm}>
            <h4>Add New {modalState.type === 'category' ? 'Category' : 'Sub-Category'}</h4>
            <input
              type="text"
              placeholder="Enter name..."
              value={modalState.newItem.name}
              onChange={(e) => setModalState(prev => ({
                ...prev,
                newItem: { ...prev.newItem, name: e.target.value }
              }))}
              style={styles.addFormInput}
            />
            <input
              type="text"
              placeholder="Enter description..."
              value={modalState.newItem.description}
              onChange={(e) => setModalState(prev => ({
                ...prev,
                newItem: { ...prev.newItem, description: e.target.value }
              }))}
              style={styles.addFormInput}
            />
            <div style={styles.addFormButtons}>
              <button
                style={{...styles.modalButton, ...styles.successButton}}
                onClick={handleAddNewItem}
              >
                Add
              </button>
              <button
                style={{...styles.modalButton, ...styles.secondaryButton}}
                onClick={() => setModalState(prev => ({ ...prev, isAddFormOpen: false }))}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {hasSearchResults && (modalState.type === 'category' || clinicalNotesData.categories.length > 0 || modalState.editingId) && (
          <div style={styles.itemList}>
            {filteredItems.map((item) => (
              <div
              key={item.id}
              style={{
                ...styles.item,
                ...(modalState.selectedItems.some(i => i.id === item.id) ? styles.selectedItem : styles.unselectedItem),
              }}
              onClick={() => toggleSelection(item)}
            >
            
                <div style={styles.itemName}>
                  {item.name}
                  {modalState.selectedItems.some(i => i.id === item.id) && (
                    <span style={{ float: 'right', color: '#1976d2' }}>✓</span>
                  )}
                </div>
                <div style={styles.itemDescription}>{item.description}</div>
              </div>
            ))}
          </div>
        )}

        <div style={styles.modalActions}>
          <button
            style={{...styles.modalButton, ...styles.secondaryButton}}
            onClick={closeModal}
          >
            Cancel
          </button>
          <button
            style={{...styles.modalButton, ...styles.primaryButton}}
            onClick={submitModalSelection}
          >
            {modalState.editingId ? 'Update' : 'Submit'} ({modalState.selectedItems.length})
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectionModal;