import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Certificates from './pages/Certificates';
import MyCertificates from './pages/MyCertificates';
import NewRequest from './pages/NewRequest';
import Employees from './pages/Employees';
import Colleges from './pages/Colleges';
import Categories from './pages/Categories';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route 
              path="certificates" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Certificates />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="my-certificates" 
              element={
                <ProtectedRoute allowedRoles={['employee']}>
                  <MyCertificates />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="new-request" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <NewRequest />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="employees" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Employees />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="colleges" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Colleges />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="categories" 
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Categories />
                </ProtectedRoute>
              } 
            />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;