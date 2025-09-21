import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import Layout from "./components/Layout";
import Patients from "./components/Pages/Patient/PatientForm";
import Dashboard from "./components/Pages/Dashboard";
import AddMedicineForm from './components/Pages/Medicine/AddMedicineForm';
import { AuthProvider } from "./utils/secure-route/AuthContext";
// import useOpdForm from "./components/Pages/Opd/Opd";
import Account from './components/Pages/Account/Account'
import Opd from "./components/Pages/Opd/Opd";
const App = () => {
  return (
    <Router>
      <AuthProvider>
      <Toaster position="top-center" />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} /> 
            <Route path="patients" element={<Patients />} />
            <Route path="opd" element={<Opd/>} />
            <Route path="inventory" element={<AddMedicineForm />} />
            <Route path="account" element={<Account/>}/>
            <Route path="certificate" element={<div>Certificate Content</div>} />
            <Route path="backup" element={<div>Backup Content</div>} />
            <Route path="admin" element={<div>Admin Panel Content</div>} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
