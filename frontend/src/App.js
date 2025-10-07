import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import IncidentView from './pages/IncidentView';
import IncidentEdit from './pages/IncidentEdit';

const PrivateRoute = ({ children }) => {
    const userInfo = localStorage.getItem('userInfo');
    return userInfo ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/incident/new" element={<PrivateRoute><IncidentEdit /></PrivateRoute>} />
          <Route path="/incident/:id" element={<PrivateRoute><IncidentView /></PrivateRoute>} />
          <Route path="/incident/:id/edit" element={<PrivateRoute><IncidentEdit /></PrivateRoute>} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;