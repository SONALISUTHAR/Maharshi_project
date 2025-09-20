import React, { useState, useEffect } from 'react';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import toast from 'react-hot-toast';

const SpecialInstructionModal = ({ 
  show, 
  onHide, 
  onSave,
  Post,
  Get,
  getAPI,
  initialSelectedInstructions
}) => {
  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState([]);
  const [searchingInstructions, setSearchingInstructions] = useState(false);
  const [selectedInstructions, setSelectedInstructions] = useState([]); // ✅ FIXED

  const fetchInstructions = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setInstructions([]);
      return;
    }

    setSearchingInstructions(true);
    try {
      const response = await Get(`${getAPI('medicineInstruction')}?search=${encodeURIComponent(searchTerm)}`);
      const data = response.results || response;
      setInstructions(data);
    } catch (error) {
      console.error("Error fetching instructions:", error.response?.data || error);
      setInstructions([]);
    } finally {
      setSearchingInstructions(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setTitle(value);

    const currentSelectedText = selectedInstructions.map(inst => inst.title).join(', ');

    if (value !== currentSelectedText && value.trim()) {
      const searchTerm = value.split(',').pop().trim();
      if (searchTerm) {
        fetchInstructions(searchTerm);
      } else {
        setInstructions([]);
      }
    } else {
      setInstructions([]);
    }
  };

  const handleInstructionSave = async () => {
    const currentSearchTerm = getCurrentSearchTerm();
    const instructionToSave = currentSearchTerm.trim();

    if (!instructionToSave) {
      toast.error("Please enter an instruction.");
      return;
    }

    if (isInstructionAlreadySelected(instructionToSave)) {
      toast.error("This instruction is already added.");
      return;
    }

    try {
      const requestData = { title: instructionToSave };
      const response = await Post('medicineInstruction', requestData);

      if (response.status === 201 || response.status === 200) {
        const newInstruction = {
          title: instructionToSave,
          id: response.data?.id || response.id
        };

        setSelectedInstructions([newInstruction]); // ✅ Replace instead of append
        setTitle(newInstruction.title);
        setInstructions([]);
        toast.success("Medicine Instruction added successfully");
      } else {
        toast.error("Failed to save instruction. Please try again.");
      }
    } catch (error) {
      console.error("Error saving instruction:", error.response?.data || error);
      toast.error("An error occurred while saving the instruction.");
    }
  };

  const selectInstruction = (instruction) => {
    setSelectedInstructions([instruction]); // ✅ Replace selection
    setTitle(instruction.title);
    setInstructions([]);
    toast.success(`"${instruction.title}" selected`);
  };

  const removeInstruction = () => {
    setSelectedInstructions([]);
    setTitle('');
  };

  const handleSaveAll = () => {
    if (selectedInstructions.length === 0) {
      toast.error("Please add at least one instruction. Special instruction is required.");
      return;
    }
    onSave(selectedInstructions[0]); // ✅ Send single instruction object
    handleClose();
  };

  const handleClose = () => {
    setTitle("");
    setInstructions([]);
    setSelectedInstructions([]);
    onHide();
  };

  useEffect(() => {
    if (show) {
      const initial = Array.isArray(initialSelectedInstructions) && initialSelectedInstructions.length
        ? initialSelectedInstructions
        : [];

      setSelectedInstructions(initial);
      setTitle(initial.map(inst => inst.title).join(', '));
    } else {
      setTitle("");
      setInstructions([]);
      setSelectedInstructions([]);
    }
  }, [show, initialSelectedInstructions]);

  const isInstructionAlreadySelected = (instructionTitle) => {
    return selectedInstructions.some(
      inst => inst.title.toLowerCase() === instructionTitle.toLowerCase()
    );
  };

  const getCurrentSearchTerm = () => {
    const currentSelectedText = selectedInstructions.map(inst => inst.title).join(', ');
    if (title === currentSelectedText) return '';

    const parts = title.split(',').map(part => part.trim());
    return parts[parts.length - 1] || '';
  };

  const currentSearchTerm = getCurrentSearchTerm();
  const shouldShowAddButton =
    currentSearchTerm &&
    !instructions.some(inst => inst.title.toLowerCase() === currentSearchTerm.toLowerCase()) &&
    !isInstructionAlreadySelected(currentSearchTerm);

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add Special Instructions</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form>
          <div className="mb-3">
            <label className="form-label">Search or Add New Instruction</label>
            <div className="d-flex">
              <input
                type="text"
                className="form-control"
                value={title}
                onChange={handleInputChange}
                placeholder="Type to search or add new instruction"
              />
              {shouldShowAddButton && (
                <button
                  type="button"
                  className="btn btn-primary ms-2"
                  onClick={handleInstructionSave}
                >
                  Add New
                </button>
              )}
            </div>
          </div>

          {selectedInstructions.length > 0 && (
            <div className="mb-3">
              <label className="form-label">Selected Instruction:</label>
              <div className="d-flex flex-wrap gap-2">
                {selectedInstructions.map((instruction, index) => (
                  <span
                    key={`${instruction.id}-${index}`}
                    className="badge bg-primary d-flex align-items-center"
                    style={{ fontSize: '0.875rem', padding: '0.5rem 0.75rem' }}
                  >
                    {instruction.title}
                    <button
                      type="button"
                      className="btn-close btn-close-white ms-2"
                      style={{ fontSize: '0.75rem' }}
                      onClick={() => removeInstruction()}
                      aria-label="Remove instruction"
                    ></button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {currentSearchTerm && (
            <div className="mb-3">
              {searchingInstructions ? (
                <div className="list-group-item">
                  <div className="d-flex align-items-center">
                    <div className="spinner-border spinner-border-sm me-2" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    Searching instructions...
                  </div>
                </div>
              ) : instructions.length > 0 ? (
                <div className="list-group">
                  <div className="text-muted small mb-2">
                    Found {instructions.length} instruction(s) for "{currentSearchTerm}":
                  </div>
                  {instructions.map((instruction, index) => {
                    const isSelected = isInstructionAlreadySelected(instruction.title);
                    return (
                      <button
                        type="button"
                        key={instruction.id || index}
                        className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${isSelected ? 'list-group-item-success' : ''}`}
                        onClick={() => !isSelected && selectInstruction(instruction)}
                        disabled={isSelected}
                      >
                        <span>{instruction.title}</span>
                        {isSelected && (
                          <span className="badge bg-success">Already Added</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="alert alert-info">
                  <small>
                    No existing instructions found for "{currentSearchTerm}". You can add it as a new instruction.
                  </small>
                </div>
              )}
            </div>
          )}
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSaveAll}
          disabled={selectedInstructions.length === 0}
        >
          Save Instruction
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SpecialInstructionModal;
