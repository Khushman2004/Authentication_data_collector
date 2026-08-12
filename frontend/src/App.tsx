import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ParticipantLayout from './layouts/ParticipantLayout';
import Landing from './pages/Landing';
// Future pages:
import Consent from './pages/Consent';
import Registration from './pages/Registration';
import PasswordExperiment from './pages/PasswordExperiment';
import BiometricExperiment from './pages/BiometricExperiment';
import Questionnaire from './pages/Questionnaire';
import Complete from './pages/Complete';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ParticipantLayout />}>
          <Route index element={<Landing />} />
          <Route path="consent" element={<Consent />} />
          <Route path="registration" element={<Registration />} />
          <Route path="experiment/password" element={<PasswordExperiment />} />
          <Route path="experiment/biometric" element={<BiometricExperiment />} />
          <Route path="questionnaire" element={<Questionnaire />} />
          <Route path="complete" element={<Complete />} />
        </Route>
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
