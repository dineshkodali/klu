import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Assignments from './pages/Assignments';
import Grading from './pages/Grading';
import Courses from './pages/Courses';
import Grades from './pages/Grades';
import Students from './pages/Teacher/Students';
import { getCurrentUser } from './utils';

// Simple check for users
const ProtectedRoute = ({ children, role }) => {
  const user = getCurrentUser();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/assignments" element={
          <ProtectedRoute>
            <Layout>
              <Assignments />
            </Layout>
          </ProtectedRoute>
        } />

        {/* Teacher Parts */}
        <Route path="/grading" element={
          <ProtectedRoute role="teacher">
            <Layout>
              <Grading />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/students" element={
          <ProtectedRoute role="teacher">
            <Layout>
              <Students />
            </Layout>
          </ProtectedRoute>
        } />

        {/* Student Parts */}
        <Route path="/courses" element={
          <ProtectedRoute role="student">
            <Layout>
              <Courses />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/grades" element={
          <ProtectedRoute role="student">
            <Layout>
              <Grades />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/settings" element={
          <ProtectedRoute>
            <Layout>
              <div className="flex flex-col items-center justify-center h-full text-slate-400 font-bold p-16 bg-white rounded-xl border border-slate-200 flat-shadow">
                <h2 className="text-2xl mb-4 text-slate-800">Your Info</h2>
                <p>Manage your account settings here.</p>
              </div>
            </Layout>
          </ProtectedRoute>
        } />

        {/* All other links go home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
