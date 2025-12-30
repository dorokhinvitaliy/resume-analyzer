import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import AuthScreen from './screens/AuthScreen';
import Layout from './components/Layout';
import AnalyzeScreen from './screens/AnalyzeScreen';
import AllResumesScreen from './screens/AllResumesScreen';
import ResumeDetailScreen from './screens/ResumeDetailScreen';
import QuestionsScreen from './screens/QuestionsScreen';
import ProfileScreen from './screens/ProfileScreen';
import PersonalDataScreen from './screens/PersonalDataScreen';
import SubscriptionScreen from './screens/SubscriptionScreen';
import PromoCodeScreen from './screens/PromoCodeScreen';

function App() {
  return (
    <AuthProvider>
      <div className="max-w-md mx-auto h-screen bg-brand-dark border-x border-gray-800">
        <Routes>
          <Route path="/" element={<AuthScreen />} />
          <Route 
            path="/main" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/main/resumes" replace />} />
            <Route path="analyze" element={<AnalyzeScreen />} />
            <Route path="resumes" element={<AllResumesScreen />} />
            <Route path="resumes/:id" element={<ResumeDetailScreen />} />
            <Route path="questions" element={<QuestionsScreen />} />
            <Route path="profile" element={<ProfileScreen />} />
            <Route path="profile/personal" element={<PersonalDataScreen />} />
            <Route path="profile/subscription" element={<SubscriptionScreen />} />
            <Route path="profile/promo" element={<PromoCodeScreen />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
