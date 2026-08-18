import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { DoctorDashboard } from './pages/DoctorDashboard';
import { ReceptionistDashboard } from './pages/ReceptionistDashboard';
import { AccountantDashboard } from './pages/AccountantDashboard';
import { PharmacistDashboard } from './pages/PharmacistDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { UnifiedPatientProfile } from './pages/UnifiedPatientProfile';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { WhatsAppDrawer } from './components/WhatsAppDrawer';
import { Toaster } from 'sonner';

const DashboardLayout = ({ children }) => {
  const { user, loading } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-xs font-bold">
        Initializing H1MS Clinical Engine...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="flex min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-100 font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Header
            onOpenWhatsAppDrawer={() => setIsWhatsAppOpen(true)}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
          />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>

        <WhatsAppDrawer
          isOpen={isWhatsAppOpen}
          onClose={() => setIsWhatsAppOpen(false)}
        />
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/dashboard/doctor" replace />} />
          
          <Route path="/dashboard/doctor" element={
            <DashboardLayout><DoctorDashboard /></DashboardLayout>
          } />
          <Route path="/dashboard/receptionist" element={
            <DashboardLayout><ReceptionistDashboard /></DashboardLayout>
          } />
          <Route path="/dashboard/accountant" element={
            <DashboardLayout><AccountantDashboard /></DashboardLayout>
          } />
          <Route path="/dashboard/pharmacy" element={
            <DashboardLayout><PharmacistDashboard /></DashboardLayout>
          } />
          <Route path="/dashboard/admin" element={
            <DashboardLayout><AdminDashboard /></DashboardLayout>
          } />
          <Route path="/dashboard/patient/:id" element={
            <DashboardLayout><UnifiedPatientProfile /></DashboardLayout>
          } />

          <Route path="*" element={<Navigate to="/dashboard/doctor" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
