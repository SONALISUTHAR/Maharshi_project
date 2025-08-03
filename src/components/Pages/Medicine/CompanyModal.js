import React, { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import toast from 'react-hot-toast';

const CompanyModal = ({ show, onHide, onSave, Post, Get, getAPI }) => {
  const [companyData, setCompanyData] = useState({
    companyName: '',
    contact: '',
    address: '',
    note: '',
    addressId: '',
    addressParts: {
      area1: '',
      area2: '',
      city: '',
      state: '',
      country: '',
      pincode: ''
    }
  });

  const [companyInput, setCompanyInput] = useState('');
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(false);

  // New state to track if user selected a company from dropdown
  const [selectedCompany, setSelectedCompany] = useState(null);

  useEffect(() => {
    if (!companyInput.trim()) {
      setCompanies([]);
      return;
    }

    const delaySearch = setTimeout(() => {
      fetchCompanies(companyInput.trim());
    }, 300);

    return () => clearTimeout(delaySearch);
  }, [companyInput]);

  const fetchCompanies = async (query) => {
    if (!query || query.length < 2) {
      setCompanies([]);
      return;
    }

    setSearching(true);
    setError(null);

    try {
      const cleanQuery = query.replace(/[^a-zA-Z0-9\s\-_]/g, '');
      const apiUrl = `${getAPI('company')}?search=${encodeURIComponent(cleanQuery)}`;

      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const results = data.results || data.data || data || [];
      setCompanies(Array.isArray(results) ? results : []);
    } catch (err) {
      console.error('Error searching companies:', err);
      setError('Failed to search companies. Please try again.');
      setCompanies([]);
    } finally {
      setSearching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCompanyData(prev => ({ ...prev, [name]: value }));
  };

  const handleCompanyInputChange = (e) => {
    const value = e.target.value;
    setCompanyInput(value);
    setCompanyData(prev => ({ ...prev, companyName: value }));

    // Reset selectedCompany if user starts typing (means they are entering a new company)
    setSelectedCompany(null);
  };

  const handleCompanySelect = (company) => {
    const addressParts = {
      area1: company.address_area1 || company.area1 || '',
      area2: company.address_area2 || company.area2 || '',
      city: company.city || '',
      state: company.state || '',
      country: company.country || '',
      pincode: company.pincode || company.pin_code || ''
    };

    const fullAddress = Object.values(addressParts).filter(Boolean).join(', ');

    setCompanyData({
      companyName: company.name || company.company_name || '',
      contact: company.contact_no || company.contact || company.phone || '',
      note: company.notes || company.note || '',
      address: fullAddress,
      addressId: company.address || company.address_id || '',
      id: company.id || company.uuid || '',
      addressParts
    });

    setSelectedCompany(company); // Set selected company here
    setCompanyInput(company.name || company.company_name || '');
    setCompanies([]);
  };

  const handleAddressClick = () => setShowAddressModal(true);

  const handleAddressSave = async (addressFormData) => {
    try {
      const payload = {
        area1: addressFormData.area1?.trim() || '',
        area2: addressFormData.area2?.trim() || '',
        pincode: addressFormData.pincode?.trim() || '',
        city: addressFormData.city?.trim() || '',
        state: addressFormData.state?.trim() || '',
        country: addressFormData.country?.trim() || '',
      };

      const response = await Post('address', payload);

      if (response.status === 201) {
        toast.success('Address added successfully');
        const addressStr = Object.values(payload).filter(Boolean).join(', ');

        setCompanyData(prev => ({
          ...prev,
          address: addressStr,
          addressId: response.data.id || response.data.uuid,
          addressParts: payload
        }));
        setShowAddressModal(false);
      }
    } catch (error) {
      console.error('Error creating address:', error);
      toast.error('Error creating address');
    }
  };

  const handleSave = async () => {
    if (!companyData.companyName.trim()) {
      setError('Company name is required');
      return;
    }

    // If user selected an existing company, just call onSave and skip POST
    if (selectedCompany) {
      toast.success('Company selected');
      onSave({
        ...companyData,
        id: selectedCompany.id || selectedCompany.uuid
      });
      handleClose();
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const payload = {
        name: companyData.companyName.trim(),
        contact_no: companyData.contact.trim(),
        address: companyData.addressId,
        notes: companyData.note.trim()
      };

      const response = await Post('company', payload);

      if (response.status === 201) {
        toast.success('Company added successfully');
        const savedCompany = {
          ...companyData,
          id: response.data.id || response.data.uuid
        };
        onSave(savedCompany);
        handleClose();
      }
    } catch (err) {
      console.error('Error saving company:', err);
      setError('Failed to save company. Please try again.');
      toast.error('Error saving company');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setCompanyData({
      companyName: '',
      contact: '',
      address: '',
      note: '',
      addressId: '',
      addressParts: {
        area1: '',
        area2: '',
        city: '',
        state: '',
        country: '',
        pincode: ''
      }
    });
    setCompanyInput('');
    setCompanies([]);
    setError(null);
    setSelectedCompany(null); // reset selected company on close
    onHide();
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add Company Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <div className="alert alert-danger">{error}</div>}
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Company Name *</label>
              <div className="position-relative">
                <input
                  type="text"
                  name="companyName"
                  className="form-control"
                  value={companyInput}
                  onChange={handleCompanyInputChange}
                  placeholder="Type to search or add new company"
                  required
                />
                {searching && (
                  <div className="position-absolute end-0 top-50 translate-middle-y me-3">
                    <div className="spinner-border spinner-border-sm" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                )}
              </div>

              {companyInput.trim() && companies.length > 0 && (
                <div className="mt-1" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                  <ul className="list-group">
                    {companies.map((company, index) => (
                      <li
                        key={company.id || company.uuid || index}
                        className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                        onClick={() => handleCompanySelect(company)}
                        style={{ cursor: "pointer" }}
                      >
                        <div>
                          <strong>{company.name || company.company_name}</strong>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {companyInput.trim() && !searching && companies.length === 0 && companyInput.length > 2 && (
                <small className="text-muted">No companies found.</small>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Contact</label>
              <input
                type="text"
                name="contact"
                className="form-control"
                value={companyData.contact}
                onChange={handleChange}
                placeholder="Phone number or email"
              />
            </div>

            <div className="col-md-12">
              <label className="form-label">Address</label>
              <input
                type="text"
                name="address"
                className="form-control"
                value={companyData.address}
                readOnly
                onClick={handleAddressClick}
                style={{ cursor: "pointer" }}
                placeholder="Click to add address"
              />
            </div>

            <div className="col-md-12">
              <label className="form-label">Note</label>
              <textarea
                name="note"
                className="form-control"
                placeholder="Enter any notes"
                rows="3"
                value={companyData.note}
                onChange={handleChange}
              />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} disabled={isLoading}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSave} disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Saving...
              </>
            ) : (
              'Save Company'
            )}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Address Modal */}
      <Modal show={showAddressModal} onHide={() => setShowAddressModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Address</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <AddressForm
            onSave={handleAddressSave}
            onCancel={() => setShowAddressModal(false)}
            initialData={companyData.addressParts}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

const AddressForm = ({ onSave, onCancel, initialData = {} }) => {
  const [addressData, setAddressData] = useState({
    area1: '',
    area2: '',
    city: '',
    state: '',
    country: '',
    pincode: '',
    ...initialData
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setAddressData(prev => ({ ...prev, ...initialData }));
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddressData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await onSave(addressData);
    } catch (error) {
      console.error('Error saving address:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldLabels = {
    area1: 'Area 1 *',
    area2: 'Area 2',
    city: 'City *',
    state: 'State *',
    country: 'Country *',
    pincode: 'Pincode *'
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      {Object.keys(fieldLabels).map((field) => (
        <div className="col-md-6" key={field}>
          <label className="form-label">{fieldLabels[field]}</label>
          <input
            type="text"
            name={field}
            className="form-control"
            value={addressData[field]}
            onChange={handleChange}
            required={['area1', 'city', 'state', 'country', 'pincode'].includes(field)}
            placeholder={`Enter ${field}`}
          />
        </div>
      ))}
      <div className="col-12 d-flex justify-content-end gap-2 mt-3">
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              Saving...
            </>
          ) : (
            'Save Address'
          )}
        </Button>
      </div>
    </form>
  );
};

export default CompanyModal;
