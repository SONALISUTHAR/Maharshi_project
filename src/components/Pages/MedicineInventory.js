// import React, { useState, useEffect } from 'react';
// import { Modal, Button } from 'react-bootstrap';
// import Table from '../ReusebleTable/Table';
// import axios from 'axios';


// const AddMedicineForm = () => {
//   const [formData, setFormData] = useState({
//     medicineCode: '',
//     companyName: '',
//     medicineName: '',
//     category: '',
//     categoryId: '', // Added to store category ID
//     specialInstruction: '',
//     dosePerDay: '',
//     doseTitle: '',
//     address: '',
//     contact: '',
//     note: '',
//     area1: '',
//     area2: '',
//     pincode: '',
//     city: '',
//     state: '',
//     country: '',
//     companyId: '',
//     addressId: '',
//     name: '',
//   });

//   const [addresses, setAddresses] = useState([]);
//   const [companies, setCompanies] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [categorySearch, setCategorySearch] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isCompanyLoading, setIsCompanyLoading] = useState(false);
//   const [isCategoryLoading, setIsCategoryLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [companyError, setCompanyError] = useState(null);
//   const [categoryError, setCategoryError] = useState(null);
//   const [medicines, setMedicines] = useState([]);

//   const columns = [
//     { field: "name", header: "Name" },
//     { field: "customer", header: "Patient Name" },
//     { field: "final_after_discount", header: "Contact No" },
//     { field: "pay_method", header: "Case City" },
//     { field: "pay_method", header: "Case No" },
//     { field: "final_after_discount", header: "Address" },
//     { field: "date", header: "Reference No" },
//   ];

//   // State for modals
//   const [showCompanyModal, setShowCompanyModal] = useState(false);
//   const [showAddressModal, setShowAddressModal] = useState(false);
//   const [showCategoryModal, setShowCategoryModal] = useState(false);
//   const [showDoseModal, setShowDoseModal] = useState(false);

//   // Fetch data when component mounts
//   useEffect(() => {
//     fetchAddresses();
//     fetchCompanies();
//     fetchMedicines();
//     fetchCategories();
//   }, []);

//   const fetchMedicines = async () => {
//     try {
//       const response = await axios.get('http://127.0.0.1:8000/api/v1/medicine/');
//       setMedicines(Array.isArray(response.data) ? response.data : []);
//     } catch (err) {
//       console.error('Error fetching medicines:', err);
//       setMedicines([]);
//     }
//   };

//   const fetchAddresses = async () => {
//     try {
//       setIsLoading(true);
//       const response = await axios.get('http://127.0.0.1:8000/api/v1/address/');
//       setAddresses(response.data);
//       setError(null);
//     } catch (err) {
//       setError('Failed to fetch addresses. Please try again.');
//       console.error('Error fetching addresses:', err);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const fetchCompanies = async () => {
//     try {
//       setIsCompanyLoading(true);
//       const response = await axios.get('http://127.0.0.1:8000/api/v1/company/');
//       setCompanies(response.data);
//       setCompanyError(null);
//     } catch (err) {
//       setCompanyError('Failed to fetch companies. Please try again.');
//       console.error('Error fetching companies:', err);
//     } finally {
//       setIsCompanyLoading(false);
//     }
//   };

//   const fetchCategories = async () => {
//     try {
//       setIsCategoryLoading(true);
//       const response = await axios.get('http://127.0.0.1:8000/api/v1/medicineCategory/');
//       setCategories(response.data);
//       setCategoryError(null);
//     } catch (err) {
//       setCategoryError('Failed to fetch categories. Please try again.');
//       console.error('Error fetching categories:', err);
//     } finally {
//       setIsCategoryLoading(false);
//     }
//   };

//   const saveAddressToAPI = async () => {
//     try {
//       setIsLoading(true);
//       const addressData = {
//         area1: formData.area1,
//         area2: formData.area2,
//         city: formData.city,
//         state: formData.state,
//         country: formData.country,
//         pincode: formData.pincode
//       };
      
//       const response = await axios.post(
//         'http://127.0.0.1:8000/api/v1/address/',
//         addressData,
//         {
//           headers: {
//             'Content-Type': 'application/json'
//           }
//         }
//       );
      
//       fetchAddresses();
//       setError(null);
//       return response.data;
//     } catch (err) {
//       setError('Failed to save address. Please try again.');
//       console.error('Error saving address:', err);
//       return null;
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const saveCompanyToAPI = async () => {
//     try {
//       setIsCompanyLoading(true);
//       const companyData = {
//         companyName: formData.companyName,
//         contact: formData.contact,
//         address: formData.addressId,
//         note: formData.note,
//         name: formData.companyName
//       };
      
//       const response = await axios.post(
//         'http://127.0.0.1:8000/api/v1/company/',
//         companyData,
//         {
//           headers: {
//             'Content-Type': 'application/json'
//           }
//         }
//       );
      
//       fetchCompanies();
//       setCompanyError(null);
//       return response.data;
//     } catch (err) {
//       setCompanyError('Failed to save company. Please try again.');
//       console.error('Error saving company:', err);
//       return null;
//     } finally {
//       setIsCompanyLoading(false);
//     }
//   };

//   const saveCategoryToAPI = async () => {
//     try {
//       setIsCategoryLoading(true);
//       const categoryData = {
//         name: formData.category,
//       };
      
//       const response = await axios.post(
//         'http://127.0.0.1:8000/api/v1/medicineCategory/',
//         categoryData,
//         {
//           headers: {
//             'Content-Type': 'application/json'
//           }
//         }
//       );
      
//       fetchCategories();
//       setCategoryError(null);
//       return response.data;
//     } catch (err) {
//       setCategoryError('Failed to save category. Please try again.');
//       console.error('Error saving category:', err);
//       return null;
//     } finally {
//       setIsCategoryLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
    
//     if (name === 'companyName') {
//       setFormData(prevData => ({ ...prevData, name: value }));
//     }
//   };

//   const handleCompanyModalOpen = () => setShowCompanyModal(true);
//   const handleCompanyModalClose = () => setShowCompanyModal(false);

//   const handleAddressModalOpen = () => setShowAddressModal(true);
//   const handleAddressModalClose = () => setShowAddressModal(false);

//   const handleCategoryModalOpen = () => setShowCategoryModal(true);
//   const handleCategoryModalClose = () => setShowCategoryModal(false);

//   const handleDoseModalOpen = () => setShowDoseModal(true);
//   const handleDoseModalClose = () => setShowDoseModal(false);

//   const handleCompanySave = async () => {
//     const savedCompany = await saveCompanyToAPI();
    
//     if (savedCompany) {
//       setFormData((prevData) => ({
//         ...prevData,
//         companyId: savedCompany.id || '',
//       }));
//       handleCompanyModalClose();
//     }
//   };

//   const handleAddressSave = async () => {
//     const savedAddress = await saveAddressToAPI();
    
//     if (savedAddress) {
//       const addressDetails = `${formData.area1}, ${formData.area2}, ${formData.city}, ${formData.state}, ${formData.country}, ${formData.pincode}`;
//       setFormData((prevData) => ({ 
//         ...prevData, 
//         address: addressDetails,
//         addressId: savedAddress.id || ''
//       }));
//       handleAddressModalClose();
//     }
//   };

//   const handleCategorySave = async () => {
//     const savedCategory = await saveCategoryToAPI();
    
//     if (savedCategory) {
//       setFormData((prevData) => ({
//         ...prevData,
//         categoryId: savedCategory.id || '',
//       }));
//       handleCategoryModalClose();
//     }
//   };

//   const handleDoseSave = () => {
//     handleDoseModalClose();
//   };

//   const handleCategorySearch = (e) => {
//     setCategorySearch(e.target.value);
//   };

//   const filteredCategories = categorySearch 
//     ? categories.filter(cat => 
//         cat.name.toLowerCase().includes(categorySearch.toLowerCase())
//       )
//     : categories;

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.medicineCode || !formData.category || !formData.companyName || !formData.dosePerDay) {
//         setError("Please fill in all required fields.");
//         return;
//     }

//     const medicineData = {
//         medicineCode: formData.medicineCode,
//         companyName: formData.companyName,
//         medicineName: formData.medicineName,
//         category: formData.categoryId || formData.category,  // Use categoryId if available
//         specialInstruction: formData.specialInstruction,
//         dosePerDay: formData.dosePerDay,
//         doseTitle: formData.doseTitle,
//         address: formData.address,
//         contact: formData.contact,
//         note: formData.note,
//         area1: formData.area1,
//         area2: formData.area2,
//         pincode: formData.pincode,
//         city: formData.city,
//         state: formData.state,
//         country: formData.country,
//         companyId: formData.companyId,
//         addressId: formData.addressId,
//     };

//     try {
//         setIsLoading(true);

//         const response = await axios.post('http://127.0.0.1:8000/api/v1/medicine/', medicineData, {
//             headers: { 'Content-Type': 'application/json' },
//         });

//         if (response.status === 201) {
//             console.log('Medicine added successfully:', response.data);
//             setFormData({
//                 medicineCode: '',
//                 companyName: '',
//                 medicineName: '',
//                 category: '',
//                 categoryId: '',
//                 specialInstruction: '',
//                 dosePerDay: '',
//                 doseTitle: '',
//                 address: '',
//                 contact: '',
//                 note: '',
//                 area1: '',
//                 area2: '',
//                 pincode: '',
//                 city: '',
//                 state: '',
//                 country: '',
//                 companyId: '',
//                 addressId: '',
//                 name: '',
//             });
            
//             // Refresh medicine list
//             fetchMedicines();
//         } else {
//             console.error('Failed to add medicine:', response);
//         }
//     } catch (err) {
//         console.error('Error adding medicine:', err);
//         setError('Failed to add medicine. Please try again.');
//     } finally {
//         setIsLoading(false);
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card shadow" style={{ borderRadius: '30px', border: "none" }}>
//         <h4
//           style={{
//             display: 'flex',
//             justifyContent: 'center',
//             backgroundColor: '#D84040',
//             color: 'white',
//             borderRadius: '30px 30px 0px 0',
//             padding: '10px',
//             margin: 0,
//           }}
//           className="mb-0"
//         >
//           Add Medicine Form
//         </h4>
//         <div style={{ borderRadius: '20px' }}>
//           <div className="card-body">
//             <form onSubmit={handleSubmit} className="row g-4">
//               <div className="col-md-3">
//                 <label className="form-label">Medicine Code</label>
//                 <input
//                   type="number"
//                   name="medicineCode"
//                   className="form-control"
//                   placeholder="Medicine code"
//                   value={formData.medicineCode}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="col-md-3">
//                 <label className="form-label">Company</label>
//                 <input
//                   type="text"
//                   name="companyName"
//                   className="form-control"
//                   placeholder="Click to add company"
//                   value={formData.companyName}
//                   readOnly
//                   onClick={handleCompanyModalOpen}
//                   style={{ cursor: "pointer" }}
//                   required
//                 />
//               </div>

//               <div className="col-md-3">
//                 <label className="form-label">Medicine Name</label>
//                 <input
//                   type="text"
//                   name="medicineName"
//                   className="form-control"
//                   placeholder="Enter medicine name"
//                   value={formData.medicineName}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="col-md-3">
//                 <label className="form-label">Category</label>
//                 <input
//                   type="text"
//                   name="category"
//                   className="form-control"
//                   placeholder="Click to set category"
//                   value={formData.category}
//                   readOnly
//                   onClick={handleCategoryModalOpen}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>

//               <div className="col-md-3">
//                 <label className="form-label">Special Instruction</label>
//                 <input
//                   type="text"
//                   name="specialInstruction"
//                   className="form-control"
//                   placeholder="Enter special instruction"
//                   value={formData.specialInstruction}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="col-md-3">
//                 <label className="form-label">Dose Per Day</label>
//                 <input
//                   type="number"
//                   name="dosePerDay"
//                   className="form-control"
//                   placeholder="Click to set dose per day"
//                   value={formData.dosePerDay}
//                   readOnly
//                   onClick={handleDoseModalOpen}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>

//               <div className="col-12 text-end">
//                 <button
//                   type="submit"
//                   style={{
//                     width: "181px",
//                     height: '45px',
//                     borderRadius: '20px',
//                     backgroundColor: '#063970',
//                     color: 'white',
//                     fontSize: '20px'
//                   }}
//                 >
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>

//       {/* Company Modal */}
//       <Modal show={showCompanyModal} onHide={handleCompanyModalClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add Company Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {companyError && <div className="alert alert-danger">{companyError}</div>}
//           <form className="row g-3">
//             <div className="col-md-6">
//               <label className="form-label">Company Name</label>
//               <input
//                 type="text"
//                 name="companyName"
//                 className="form-control"
//                 value={formData.companyName}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6">
//               <label className="form-label">Contact</label>
//               <input
//                 type="text"
//                 name="contact"
//                 className="form-control"
//                 value={formData.contact}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-12">
//               <label className="form-label">Address</label>
//               <input
//                 type="text"
//                 name="address"
//                 className="form-control"
//                 value={formData.address}
//                 readOnly
//                 onClick={handleAddressModalOpen}
//                 style={{ cursor: "pointer" }}
//               />
//             </div>
//             <div className="col-md-12">
//               <label className="form-label">Note</label>
//               <textarea
//                 name="note"
//                 className="form-control"
//                 placeholder="Enter any notes"
//                 rows="2"
//                 value={formData.note}
//                 onChange={handleChange}
//               ></textarea>
//             </div>
//           </form>
          
//           {/* Display existing companies if available */}
//           {companies.length > 0 && (
//             <div className="mt-3">
//               <h6>Existing Companies</h6>
//               <div style={{maxHeight: '150px', overflowY: 'auto'}} className="mt-2">
//                 {companies.map((company, index) => (
//                   <div 
//                     key={index} 
//                     className="border p-2 mb-1" 
//                     style={{cursor: 'pointer'}}
//                     onClick={() => {
//                       setFormData({
//                         ...formData,
//                         companyName: company.companyName || '',
//                         contact: company.contact || '',
//                         address: company.address || '',
//                         note: company.note || '',
//                         companyId: company.id || '',
//                         name: company.companyName || ''
//                       });
//                     }}
//                   >
//                     <strong>{company.companyName}</strong>
//                     <div className="small text-muted">{company.contact}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           {isCompanyLoading ? (
//             <span>Saving...</span>
//           ) : (
//             <>
//               <Button variant="secondary" onClick={handleCompanyModalClose}>
//                 Close
//               </Button>
//               <Button variant="primary" onClick={handleCompanySave}>
//                 Save Company
//               </Button>
//             </>
//           )}
//         </Modal.Footer>
//       </Modal>

//       {/* Address Modal */}
//       <Modal show={showAddressModal} onHide={handleAddressModalClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add Address Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {error && <div className="alert alert-danger">{error}</div>}
//           <form className="row g-3">
//             <div className="col-md-6">
//               <label className="form-label">Area 1</label>
//               <input
//                 type="text"
//                 name="area1"
//                 className="form-control"
//                 value={formData.area1}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6">
//               <label className="form-label">Area 2</label>
//               <input
//                 type="text"
//                 name="area2"
//                 className="form-control"
//                 value={formData.area2}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6">
//               <label className="form-label">City</label>
//               <input
//                 type="text"
//                 name="city"
//                 className="form-control"
//                 value={formData.city}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6">
//               <label className="form-label">State</label>
//               <input
//                 type="text"
//                 name="state"
//                 className="form-control"
//                 value={formData.state}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6">
//               <label className="form-label">Country</label>
//               <input
//                 type="text"
//                 name="country"
//                 className="form-control"
//                 value={formData.country}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6">
//               <label className="form-label">Pincode</label>
//               <input
//                 type="text"
//                 name="pincode"
//                 className="form-control"
//                 value={formData.pincode}
//                 onChange={handleChange}
//               />
//             </div>
//           </form>
          
//           {/* Display existing addresses if available */}
//           {addresses.length > 0 && (
//             <div className="mt-3">
//               <h6>Existing Addresses</h6>
//               <div style={{maxHeight: '150px', overflowY: 'auto'}} className="mt-2">
//                 {addresses.map((addr, index) => (
//                   <div 
//                     key={index} 
//                     className="border p-2 mb-1" 
//                     style={{cursor: 'pointer'}}
//                     onClick={() => {
//                       const addressDetails = `${addr.area1}, ${addr.area2}, ${addr.city}, ${addr.state}, ${addr.country}, ${addr.pincode}`;
//                       setFormData({
//                         ...formData,
//                         area1: addr.area1 || '',
//                         area2: addr.area2 || '',
//                         city: addr.city || '',
//                         state: addr.state || '',
//                         country: addr.country || '',
//                         pincode: addr.pincode || '',
//                         addressId: addr.id || '',
//                         address: addressDetails
//                       });
//                     }}
//                   >
//                     {`${addr.area1}, ${addr.area2}, ${addr.city}, ${addr.state}, ${addr.country}, ${addr.pincode}`}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           {isLoading ? (
//             <span>Saving...</span>
//           ) : (
//             <>
//               <Button variant="secondary" onClick={handleAddressModalClose}>
//                 Close
//               </Button>
//               <Button variant="primary" onClick={handleAddressSave}>
//                 Save Address
//               </Button>
//             </>
//           )}
//         </Modal.Footer>
//       </Modal>

//       {/* Category Modal */}
//       <Modal show={showCategoryModal} onHide={handleCategoryModalClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Set Medicine Category</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {categoryError && <div className="alert alert-danger">{categoryError}</div>}
//           <form className="row g-3">
//             <div className="col-md-12">
//               <label className="form-label">Category</label>
//               <input
//                 type="text"
//                 name="category"
//                 className="form-control"
//                 placeholder="Enter category name"
//                 value={formData.category}
//                 onChange={handleChange}
//               />
//             </div>
//           </form>
          
//           {/* Search existing categories */}
//           <div className="mt-3">
//             <div className="input-group mb-3">
//               <input
//                 type="text"
//                 className="form-control"
//                 placeholder="Search categories..."
//                 value={categorySearch}
//                 onChange={handleCategorySearch}
//               />
//             </div>
            
//             {/* Display existing categories */}
//             {filteredCategories.length > 0 && (
//               <div className="mt-2">
//                 <h6>Existing Categories</h6>
//                 <div style={{maxHeight: '150px', overflowY: 'auto'}} className="mt-2">
//                   {filteredCategories.map((cat, index) => (
//                     <div 
//                       key={index} 
//                       className="border p-2 mb-1" 
//                       style={{cursor: 'pointer'}}
//                       onClick={() => {
//                         setFormData({
//                           ...formData,
//                           category: cat.name || '',
//                           categoryId: cat.id || ''
//                         });
//                       }}
//                     >
//                       <strong>{cat.name}</strong>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         </Modal.Body>
//         <Modal.Footer>
//           {isCategoryLoading ? (
//             <span>Saving...</span>
//           ) : (
//             <>
//               <Button variant="secondary" onClick={handleCategoryModalClose}>
//                 Close
//               </Button>
//               <Button variant="primary" onClick={handleCategorySave}>
//                 Save Category
//               </Button>
//             </>
//           )}
//         </Modal.Footer>
//       </Modal>

//       {/* Dose Modal */}
//       <Modal show={showDoseModal} onHide={handleDoseModalClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Set Dose Per Day</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <form className="row g-3">
//             <div className="col-md-12">
//               <label className="form-label">Title</label>
//               <input
//                 type="text"
//                 name="doseTitle"
//                 className="form-control"
//                 value={formData.doseTitle || ''}
//                 onChange={(e) => setFormData({ ...formData, doseTitle: e.target.value })}
//               />
//             </div>
//             <div className="col-md-12">
//               <label className="form-label">Dose Per Day</label>
//               <input
//                 type="number"
//                 name="dosePerDay"
//                 className="form-control"
//                 value={formData.dosePerDay}
//                 onChange={(e) => setFormData({ ...formData, dosePerDay: e.target.value })}
//               />
//             </div>
//           </form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleDoseModalClose}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleDoseSave}>
//             Save
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       {/* table */}
//       <div
//         className="container mt-5"
//         style={{
//           backgroundColor: "white",
//           boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.2)",
//           border: "none",
//           borderRadius: '30px',
//           padding: '20px',
//         }}
//       >
//         <Table
//           data={medicines}
//           showFooter={false}
//           columns={columns}
//           showAction={true}
//         />
//       </div>
//     </div>
//   );
// };

// export default AddMedicineForm;