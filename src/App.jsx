import React, { useState } from 'react';
// Import our newly created independent modular screen files
import LandingScreen from './components/LandingScreen';
import SignupScreen from './components/SignupScreen';
import LoginScreen from './components/LoginScreen';
import ProfileScreen from './components/ProfileScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [userData, setUserData] = useState({
    name: 'Marry Doe',
    email: 'Marrydoe@gmail.com',
    phone: '9784561230',
    agency: 'Doe Agency'
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200 p-5 font-sans select-none">
      <div className="w-full max-w-[375px] h-[812px] bg-[#f8f9fa] flex flex-col justify-between shadow-2xl rounded-xl overflow-hidden box-border relative">
        
        {currentScreen === 'landing' && (
          <LandingScreen onNavigate={setCurrentScreen} />
        )}

        {currentScreen === 'signup' && (
          <SignupScreen userData={userData} setUserData={setUserData} onNavigate={setCurrentScreen} />
        )}

        {currentScreen === 'login' && (
          <LoginScreen userData={userData} onNavigate={setCurrentScreen} />
        )}

        {currentScreen === 'profile' && (
          <ProfileScreen userData={userData} onNavigate={setCurrentScreen} />
        )}

      </div>
    </div>
  );
}