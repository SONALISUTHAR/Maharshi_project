// import React, { useState, useEffect } from "react";
// import Table from "../ReusebleTable/Table";
// import Modal from "react-bootstrap/Modal";
// import Button from "react-bootstrap/Button";
// import axios from "axios";

// function Patient() {
 
//   const initialFormData = {
//     name: "",
//     gender: "",
//     contact_no: "",
//     date_of_birth: "", 
//     age: "",
//     address_id: "", 
//     address_display: "", 
//     family_history: "",
//     patient_history: "",
//     case_city: "",
//     case_no: "", 
//     opening_balance: "", 
//     is_nri: false, 
//     reference_name: "",
//     note: "",

//     area1: "",
//     area2: "",
//     pincode: "",
//     city: "",
//     state: "",
//     country: "",
//   };
  
//   const [title, setTitle] = useState("");
//   const [showData, setShowData] = useState([]);
//   const [searchingDiseases, setSearchingDiseases] = useState(false);
//   const [diseases, setDiseases] = useState([]);
//   const [formData, setFormData] = useState(initialFormData);
//   const [showModal, setShowModal] = useState(false);
//   const [diseaseInput, setDiseaseInput] = useState("");
//   const [showFamilyHistoryModal, setShowFamilyHistoryModal] = useState(false);
//   const [familyHistoryData, setFamilyHistoryData] = useState({
//     member: "", 
//     memberName: "", 
//     disease: [],
//   });
//   const [memberInput, setMemberInput] = useState("");
//   const [showDiseaseModal, setShowDiseaseModal] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [diseaseList, setDiseaseList] = useState([]);
//   const [familyMembers, setFamilyMembers] = useState([]);

//   const columns = [
//     { field: "name", header: "Patient Name" },
//     { field: "contact_no", header: "Contact No" },
//     { field: "case_city", header: "Case City" },
//     { field: "case_no", header: "Case No" },
//     { field: "address", header: "Address" },
//     { field: "reference_name", header: "Reference No" },
//   ];

//   useEffect(() => {
//     fetchPatientData();
//   }, []);

//   const fetchPatientData = async () => {
//     try {
//       const response = await axios.get("http://127.0.0.1:8000/api/v1/patient/");
//       setShowData(response.data.results); 
//       console.log(response.data.results);
//     } catch (error) {
//       console.error("Error fetching patient data:", error.response?.data || error);
//     }
//   };
  
//   // Modal handlers
//   const toggleModal = (modalSetter) => () => modalSetter(prev => !prev);

//   // Form handlers
//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleMemberInputChange = (e) => {
//     setMemberInput(e.target.value);
//   };

//   const handleMemberInputKeyDown = (e) => {
//     if (e.key === "Enter" && memberInput.trim()) {
//       e.preventDefault();
//       addMember(memberInput.trim());
//       setMemberInput("");
//     }
//   };

//   const addMember = (member) => {
//     if (!familyMembers.includes(member)) {
//       setFamilyMembers((prev) => [...prev, member]);
//     }
//   };

//   const handleFamilyHistoryChange = (e) => {
//     setFamilyHistoryData((prev) => ({
//       ...prev,
//       member: e.target.value,
//     }));
//   };

//   const handleModalSave = async () => {
//     try {
//       const payload = {
//         area1: formData.area1?.trim() || "",
//         area2: formData.area2?.trim() || "",
//         pincode: formData.pincode?.trim() || "",
//         city: formData.city?.trim() || "",
//         state: formData.state?.trim() || "",
//         country: formData.country?.trim() || "",
//       };
  
//       console.log("Sending Address Payload:", payload);
  
//       const response = await axios.post(
//         "http://127.0.0.1:8000/api/v1/address/",
//         payload,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );
  
//       if (response.status === 201) {
//         console.log("Address created:", response.data);
//         // Store the address UUID and display string separately
//         const addressId = response.data.id || response.data.uuid;
//         const fullAddress = `${payload.area1}, ${payload.area2 ? payload.area2 + ", " : ""}${payload.city}, ${payload.state}, ${payload.country} - ${payload.pincode}`;
        
//         setFormData((prev) => ({ 
//           ...prev, 
//           address_id: addressId,
//           address_display: fullAddress 
//         }));
        
//         setShowModal(false);
//       }
//     } catch (error) {
//       if (error.response) {
//         console.error("Server Response Error:", error.response.data);
//         alert("Error creating address: " + JSON.stringify(error.response.data));
//       } else {
//         console.error("Request Error:", error.message);
//         alert("Error creating address: " + error.message);
//       }
//     }
//   };

//   const handleRemoveDisease = (index) => {
//     setFamilyHistoryData((prev) => ({
//       ...prev,
//       disease: prev.disease.filter((_, i) => i !== index),
//     }));
//   };

//   // Fetch diseases dynamically when the user types
//   useEffect(() => {
//     const fetchDiseases = async () => {
//       if (!diseaseInput.trim()) {
//         setDiseases([]);
//         return;
//       }

//       setSearchingDiseases(true);
//       try {
//         const response = await axios.get(`http://127.0.0.1:8000/api/v1/disease/?search=${diseaseInput}`);
//         setDiseases(response.data.results);
//         console.log(response.data.results);
//       } catch (error) {
//         console.error("Error fetching diseases:", error);
//         setDiseases([]);
//       }
//       setSearchingDiseases(false);
//     };

//     const delaySearch = setTimeout(fetchDiseases, 300); // Debounce API call
//     return () => clearTimeout(delaySearch);
//   }, [diseaseInput]);

//   // Add selected disease to the list
//   const addDisease = (disease) => {
//     if (!familyHistoryData.disease.some((d) => d.id === disease.id)) {
//       setFamilyHistoryData((prev) => ({
//         ...prev,
//         disease: [...prev.disease, disease], // Add disease object with id and title
//       }));
//     }
//     setDiseaseInput(""); // Clear input after selection
//   };

//   // Handle disease input change
//   const handleDiseaseInputChange = (e) => {
//     const input = e.target.value;
//     setDiseaseInput(input);
//     fetchDiseases(input);
//   };

//   // Handle pressing "Enter" key to add disease
//   const handleDiseaseInputKeyDown = (e) => {
//     if (e.key === "Enter" && diseaseInput.trim()) {
//       e.preventDefault();
//       addDisease(diseaseInput.trim());
//       setDiseaseInput("");
//     }
//   };

//   // Submit form data to backend
//   const handleFamilyHistoryModalSave = async () => {
//     if (!familyHistoryData.member) {
//       alert("Please select a family member.");
//       return;
//     }
  
//     if (familyHistoryData.disease.length === 0) {
//       alert("Please add at least one disease.");
//       return;
//     }
  
//     try {
//       // Extract disease UUIDs
//       const diseaseUUIDs = familyHistoryData.disease.map((d) => d.id);
  
//       // Submit to the backend
//       const response = await axios.post("http://127.0.0.1:8000/api/v1/familyHistory/", {
//         member: familyHistoryData.member,
//         disease: diseaseUUIDs, // Send only UUIDs
//         notes: familyHistoryData.notes || "",
//       });
  
//       if (response.status === 201) {
//         // Update the formData.family_history as a string for display purposes
//         const historyText = `${familyHistoryData.member}: ${familyHistoryData.disease.map((d) => d.title).join(", ")}`;
//         setFormData((prev) => ({
//           ...prev,
//           family_history: prev.family_history ? `${prev.family_history}; ${historyText}` : historyText,
//         }));
//         setShowFamilyHistoryModal(false);
//         setFamilyHistoryData({ member: "", disease: [], notes: "" });
//       }
//     } catch (error) {
//       console.error("Error saving family history:", error.response?.data || error);
//       alert("Error saving family history: " + JSON.stringify(error.response?.data || error.message));
//     }
//   };
//   const fetchDiseases = async (searchTerm) => {
//     if (!searchTerm.trim()) return;
  
//     setSearchingDiseases(true);
//     try {
//       const response = await axios.get(`http://127.0.0.1:8000/api/v1/disease/?search=${searchTerm}`);
//       setDiseases(response.data.results); // Ensure results contain { id: "uuid", title: "name" }
//     } catch (error) {
//       console.error("Error fetching diseases:", error);
//     } finally {
//       setSearchingDiseases(false);
//     }
//   };

//   const handleDiseaseSave = async () => {
//     const diseaseToSave = title.trim();
  
//     if (!diseaseToSave) {
//       alert("Please enter a disease name.");
//       return;
//     }
  
//     try {
//       const requestData = { title: diseaseToSave, name: diseaseToSave };
//       const response = await axios.post("http://127.0.0.1:8000/api/v1/disease/", requestData);
  
//       if (response.status === 201 || response.status === 200) {
//         // Update the disease list
//         setDiseaseList((prevList) => [...prevList, diseaseToSave]);
  
//         // Update the formData.patient_history as a string
//         setFormData((prev) => {
//           const existingHistory = prev.patient_history ? prev.patient_history.split(", ") : [];
//           if (!existingHistory.includes(diseaseToSave)) {
//             return {
//               ...prev,
//               patient_history: existingHistory.length
//                 ? `${prev.patient_history}, ${diseaseToSave}`
//                 : diseaseToSave,
//             };
//           }
//           return prev;
//         });
  
//         setTitle("");
//         setShowDiseaseModal(false);
//       } else {
//         alert("Failed to save disease. Please try again.");
//       }
//     } catch (error) {
//       console.error("Error saving disease:", error);
//       alert("An error occurred while saving the disease.");
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
  
//     // Extract disease UUIDs from familyHistoryData
//     const familyHistoryUUIDs = familyHistoryData.disease.map((d) => d.id);
  
//     // Create a payload with the correct field names expected by the API
//     const payload = {
//       name: formData.name,
//       gender: formData.gender,
//       contact_no: formData.contact_no,
//       date_of_birth: formData.date_of_birth,
//       age: formData.age,
//       address: formData.address_id, // Send UUID, not the display string
//       family_history: familyHistoryUUIDs, // Send as an array of UUIDs
//       patient_history: formData.patient_history, // Ensure this is also in the correct format
//       case_city: formData.case_city,
//       case_no: formData.case_no,
//       opening_balance: formData.opening_balance,
//       is_nri: formData.is_nri,
//       reference_name: formData.reference_name,
//       note: formData.note,
//     };
  
//     console.log("Sending Patient Payload:", payload);
  
//     try {
//       const response = await axios.post(
//         "http://127.0.0.1:8000/api/v1/patient/",
//         payload,
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );
  
//       if (response.status === 201) {
//         console.log("Patient Data Saved Successfully:", response.data);
//         setFormData(initialFormData);
//         alert("Patient data saved successfully!");
//         fetchPatientData(); // Refresh the patient list
//       }
//     } catch (error) {
//       console.error("Error submitting patient data:", error.response?.data || error);
//       alert("Failed to save patient data: " + JSON.stringify(error.response?.data || error.message));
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
//           Patient Information Form
//         </h4>
//         <div style={{ borderRadius: '20px' }}>
//           <div className="card-body">
//             <form onSubmit={handleSubmit} className="row g-4">
//               <div className="col-md-3">
//                 <label className="form-label">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   className="form-control"
//                   placeholder="Enter full name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Gender</label>
//                 <select
//                   name="gender"
//                   className="form-select"
//                   value={formData.gender}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select gender</option>
//                   <option value="male">Male</option>
//                   <option value="female">Female</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Contact No</label>
//                 <input
//                   type="tel"
//                   name="contact_no"
//                   className="form-control"
//                   placeholder="Enter phone number"
//                   value={formData.contact_no}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Date of Birth</label>
//                 <input
//                   type="date"
//                   name="date_of_birth"
//                   className="form-control"
//                   value={formData.date_of_birth}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Age</label>
//                 <input
//                   type="number"
//                   name="age"
//                   className="form-control"
//                   placeholder="Enter age"
//                   value={formData.age}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Address</label>
//                 <input
//                   type="text"
//                   name="address_display"
//                   className="form-control"
//                   placeholder="Click to add address"
//                   value={formData.address_display}
//                   readOnly
//                   onClick={toggleModal(setShowModal)}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Family History</label>
//                 <input
//                   name="family_history"
//                   className="form-control"
//                   placeholder="Click to add family history"
//                   value={formData.family_history}
//                   readOnly
//                   onClick={toggleModal(setShowFamilyHistoryModal)}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Past History</label>
//                 <input
//                   name="patient_history"
//                   className="form-control"
//                   placeholder="Click to add past history"
//                   value={formData.patient_history}
//                   readOnly
//                   onClick={toggleModal(setShowDiseaseModal)}
//                   style={{ cursor: "pointer" }}
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Case City</label>
//                 <input
//                   type="text"
//                   name="case_city"
//                   className="form-control"
//                   placeholder="Enter city"
//                   value={formData.case_city}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Case No</label>
//                 <input
//                   type="number"
//                   name="case_no"
//                   className="form-control"
//                   placeholder="Enter case number"
//                   value={formData.case_no}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Opening Balance</label>
//                 <input
//                   type="number"
//                   name="opening_balance"
//                   className="form-control"
//                   placeholder="Enter balance"
//                   value={formData.opening_balance}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Reference Name</label>
//                 <input
//                   type="text"
//                   name="reference_name"
//                   className="form-control"
//                   placeholder="Enter reference name"
//                   value={formData.reference_name}
//                   onChange={handleChange}
//                 />
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Note</label>
//                 <textarea
//                   name="note"
//                   className="form-control"
//                   placeholder="Enter any notes"
//                   rows="2"
//                   value={formData.note}
//                   onChange={handleChange}
//                 ></textarea>
//               </div>
//               <div className="col-md-3">
//                 <label className="form-label">Is NRI</label>
//                 <div className="form-check">
//                   <input
//                     type="checkbox"
//                     name="is_nri"
//                     className="form-check-input"
//                     checked={formData.is_nri}
//                     onChange={handleChange}
//                   />
//                   <label className="form-check-label">Yes</label>
//                 </div>
//               </div>
//               <div className="col-12 text-end">
//                 <button type="submit" style={{
//                   width: "181px",
//                   height: '45px',
//                   borderRadius: '20px',
//                   backgroundColor: '#063970',
//                   color: 'white',
//                   fontSize: '20px'
//                 }}>
//                   Submit
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>

//       {/* Address Modal */}
//       <Modal show={showModal} onHide={toggleModal(setShowModal)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add Address</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <form className="row g-3">
//             {[
//               { label: "Area 1", name: "area1" },
//               { label: "Area 2", name: "area2" },
//               { label: "Pincode", name: "pincode" },
//               { label: "City", name: "city" },
//               { label: "State", name: "state" },
//               { label: "Country", name: "country" },
//             ].map(({ label, name }) => (
//               <div className="col-md-6" key={name}>
//                 <label className="form-label">{label}</label>
//                 <input
//                   type="text"
//                   name={name}
//                   className="form-control"
//                   value={formData[name]}
//                   onChange={handleChange}
//                 />
//               </div>
//             ))}
//           </form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={toggleModal(setShowModal)}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleModalSave}>
//             Save Address
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       <Modal show={showFamilyHistoryModal} onHide={() => setShowFamilyHistoryModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add Family History</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <form className="row g-3">
//             {/* Family Member Input */}
//             <div className="col-12">
//               <label className="form-label">Add Family Member</label>
//               <div className="input-group">
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Type member name and press Enter"
//                   value={memberInput}
//                   onChange={(e) => setMemberInput(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && memberInput.trim()) {
//                       e.preventDefault();
//                       setFamilyMembers([...familyMembers, memberInput.trim()]);
//                       setMemberInput("");
//                     }
//                   }}
//                 />
//                 <button
//                   type="button"
//                   className="btn btn-outline-secondary"
//                   onClick={() => {
//                     if (memberInput.trim()) {
//                       setFamilyMembers([...familyMembers, memberInput.trim()]);
//                       setMemberInput("");
//                     }
//                   }}
//                 >
//                   Add
//                 </button>
//               </div>
//             </div>

//             {/* Family Member Dropdown */}
//             <div className="col-md-6">
//               <label className="form-label">Select Member</label>
//               <select
//                 className="form-select"
//                 value={familyHistoryData.member}
//                 onChange={(e) => setFamilyHistoryData({ ...familyHistoryData, member: e.target.value })}
//                 required
//               >
//                 <option value="">Select family member</option>
//                 {familyMembers.map((member, index) => (
//                   <option key={index} value={member}>
//                     {member}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Disease Input */}
//             <div className="col-12">
//               <label className="form-label">Disease</label>
//               <input
//                 type="text"
//                 className="form-control"
//                 placeholder="Search and add disease"
//                 value={diseaseInput}
//                 onChange={(e) => setDiseaseInput(e.target.value)}
//               />
//             </div>

//             {/* Disease Suggestions */}
//             {diseaseInput.trim() && (
//               <div className="col-12 mt-2">
//                 <ul className="list-group">
//                   {searchingDiseases ? (
//                     <li className="list-group-item">Loading...</li>
//                   ) : diseases.length === 0 ? (
//                     <li className="list-group-item">No diseases found</li>
//                   ) : (
//                     diseases.map((disease) => (
//                       <li
//                         key={disease.id}
//                         className="list-group-item list-group-item-action"
//                         onClick={() => addDisease(disease)}
//                       >
//                         {disease.title} 
//                       </li>
//                     ))
//                   )}
//                 </ul>
//               </div>
//             )}

//             {/* Display Selected Diseases */}
//             <div className="col-12 mt-2">
//               <label className="form-label">Added Diseases:</label>
//               <div>
//                 {familyHistoryData.disease.length === 0 ? (
//                   <p className="text-muted">No diseases added yet</p>
//                 ) : (
//                   familyHistoryData.disease.map((d, index) => (
//                     <span
//                       key={index}
//                       className="badge bg-primary me-2 mb-2"
//                       style={{ cursor: "pointer", fontSize: "0.9rem", padding: "0.4rem" }}
//                       onClick={() => handleRemoveDisease(index)}
//                     >
//                       {d.title} ✖
//                     </span>
//                   ))
//                 )}
//               </div>
//             </div>
//           </form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowFamilyHistoryModal(false)}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleFamilyHistoryModalSave}>
//             Save Family History
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       <Modal show={showDiseaseModal} onHide={toggleModal(setShowDiseaseModal)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add Past History</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <form>
//             <div className="mb-3">
//               <label className="form-label">Title / Search Disease</label>
//               <div className="d-flex">
//                 <input
//                   type="text"
//                   className="form-control"
//                   value={title}
//                   onChange={(e) => {
//                     setTitle(e.target.value);
//                     fetchDiseases(e.target.value);
//                   }}
//                   placeholder="Type to search or add new disease"
//                 />
//                 {title && !diseaseList.includes(title) && (
//                   <button
//                     type="button"
//                     className="btn btn-primary ms-2"
//                     onClick={handleDiseaseSave}
//                   >
//                     Add
//                   </button>
//                 )}
//               </div>
//             </div>

//             {searchingDiseases ? (
//               <div className="list-group-item">Searching...</div>
//             ) : (
//               diseaseList.length > 0 && (
//                 <div className="list-group">
//                   {diseaseList.map((disease, index) => (
//                     <button
//                       type="button"
//                       key={index}
//                       className="list-group-item list-group-item-action"
//                       onClick={() => {
//                         setTitle(disease);
//                         setFormData(prev => ({
//                           ...prev,
//                           patient_history: prev.patient_history
//                             ? `${prev.patient_history}, ${disease}`
//                             : disease,
//                         }));
//                         setShowDiseaseModal(false);
//                       }}
//                     >
//                       {disease}
//                     </button>
//                   ))}
//                 </div>
//               )
//             )}
//           </form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={toggleModal(setShowDiseaseModal)}>
//             Close
//           </Button>
//           <Button variant="primary" onClick={handleDiseaseSave}>
//             Save Disease
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       {/* Table */}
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
//           data={showData}
//           showFooter={false}
//           columns={columns}
//           showAction={true}
//         />
//       </div>
//     </div>
//   );
// }

// export default Patient;