import React, { useState, useEffect, useRef } from 'react';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import toast from 'react-hot-toast';

const AddressModal = ({
  show,
  onHide,
  formData,
  handleChange,
  onSave,
  Post,
  getAPI
}) => {
  const [area1Input, setArea1Input] = useState("");
  const [addresses, setAddresses] = useState([]);
  const [searching, setSearching] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const isSelecting = useRef(false);

  // 🔍 Debounced search
  useEffect(() => {
    if (isSelecting.current) {
      isSelecting.current = false;
      return;
    }

    const delayDebounce = setTimeout(() => {
      const fetchAddresses = async () => {
        if (!(area1Input || "").trim()) {
          setAddresses([]);
          return;
        }
        setSearching(true);
        try {
          const apiUrl = `${getAPI("address")}?search=${encodeURIComponent(area1Input)}`;
          const res = await fetch(apiUrl);
          const response = await res.json();

          const data = response.results || response;
          setAddresses(Array.isArray(data) ? data : []);
        } catch (err) {
          console.error("Error fetching addresses:", err);
          setAddresses([]);
        } finally {
          setSearching(false);
        }
      };

      fetchAddresses();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [area1Input, getAPI]);

  // 📝 Handle input change
  const handleArea1Change = (e) => {
    const value = e.target.value || "";
    setArea1Input(value);
    setSelectedAddress(null); // Clear selection when typing
    handleChange(e);
  };

  // ✅ Select existing address
  const selectExistingAddress = (address) => {
    // Fill form with existing address data
    ["area1", "area2", "pincode", "city", "state", "country"].forEach((key) => {
      handleChange({ target: { name: key, value: address[key] || "" } });
    });

    setArea1Input(address.area1 || "");
    setSelectedAddress(address);
    setAddresses([]);
    isSelecting.current = true;
    toast.success("Existing address selected!");
  };

  const isAddressInList = (input) => {
    return addresses.find(a => a.area1?.toLowerCase() === input.toLowerCase());
  };

  
  const handleAddNewAddress = async () => {
    const newArea = (area1Input || "").trim();
    if (!newArea) {
      toast("Please enter an area name.", { icon: "ℹ️" });
      return;
    }
  
    // Validate required fields
    if (!formData.city || !formData.state || !formData.country) {
      toast.error("Please fill in all required fields (City, State, Country)");
      return;
    }
  
    // ✅ Check if address already exists
    const existing = isAddressInList(newArea);
    if (existing) {
      toast("This address already exists. Please select it from the list.", { icon: "ℹ️" });
      return;
    }
  
    try {
      const addressData = {
        area1: newArea,
        area2: formData.area2 || "",
        pincode: formData.pincode || "",
        city: formData.city || "",
        state: formData.state || "",
        country: formData.country || ""
      };
  
      const response = await Post("address", addressData);
  
      if (response && (response.status === 201 || response.status === 200 || response.id)) {
        const newAddress = {
          id: response.id || Date.now(),
          ...addressData
        };
  
        setSelectedAddress(newAddress);
        toast.success("New address created successfully!");
        setAddresses([]);
      } else {
        toast.error("Failed to save new address.");
      }
    } catch (error) {
      console.error("Error saving address:", error);
      if (error.response?.status === 409 || error.response?.status === 400) {
        toast.error("Address already exists!");
      } else {
        toast.error("An error occurred while saving the address.");
      }
    }
  };
  

  const handleSave = async () => {
    if (!selectedAddress) {
      toast("Please select or create an address first.", { icon: "ℹ️" });
      return;
    }
  
    try {
      await onSave(selectedAddress); // ✅ Send selected/existing/new address to parent
      toast.success("Address saved successfully!");
      onHide();
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Failed to save address.");
    }
  };
  

  // Reset when modal opens
  useEffect(() => {
    if (show) {
      setSelectedAddress(null);
      setArea1Input("");
      setAddresses([]);
    }
  }, [show]);

  // Check if current input matches existing address
  const isExistingAddress = addresses.some(a => 
    a.area1?.toLowerCase() === area1Input.toLowerCase()
  );

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add Address</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Status indicator */}
        {selectedAddress?.id && (
          <div className="alert alert-success mb-3" role="alert">
            ✅ Address selected: <strong>{selectedAddress.area1}</strong>
          </div>
        )}
        
        <form className="row g-3">
          {/* Area 1 */}
          <div className="col-md-6">
            <label className="form-label">Area 1 *</label>
            <div className="d-flex">
              <input
                type="text"
                name="area1"
                className="form-control"
                value={area1Input}
                onChange={handleArea1Change}
                placeholder="Type to search or add area"
                required
              />
             {area1Input && !isExistingAddress && (
                <button
                  type="button"
                  className="btn btn-primary ms-2"
                  onClick={handleAddNewAddress}
                  disabled={!formData.city || !formData.state || !formData.country}
                >
                  Add New
                </button>
              )}
            </div>

            {/* Search Results */}
            {area1Input.trim() && !selectedAddress && (
              <div className="mt-2">
                {searching ? (
                  <div className="list-group-item">Searching...</div>
                ) : addresses.length > 0 ? (
                  <div className="list-group">
                    <div className="text-muted small mb-2">Search Results:</div>
                    {addresses.map((address) => (
                      <button
                        type="button"
                        key={address.id}
                        className="list-group-item list-group-item-action"
                        onClick={() => selectExistingAddress(address)}
                      >
                        {address.area1} ({address.city}, {address.state})
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-muted">
                    No existing addresses found. You can add "{area1Input}" as a new address.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Other fields */}
          {["area2", "pincode", "city", "state", "country"].map((name) => (
            <div className="col-md-6" key={name}>
              <label className="form-label">
                {name.charAt(0).toUpperCase() + name.slice(1)}
                {["city", "state", "country"].includes(name) && " *"}
              </label>
              <input
                type="text"
                name={name}
                className="form-control"
                value={formData[name] || ""}
                onChange={handleChange}
                required={["city", "state", "country"].includes(name)}
              />
            </div>
          ))}
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
        <Button 
          variant="primary" 
          onClick={handleSave}
          disabled={!selectedAddress}
        >
          Save Address
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AddressModal;