import React from 'react';

export default function LandingScreen({ onNavigate }) {
  return (
    <div className="h-full flex flex-col justify-between px-6 pb-10 pt-20">
      <div className="flex-1" />
      <div className="flex flex-col">
        <h1 className="text-[26px] font-bold text-[#1a1d20] mb-2 tracking-tight">
          Welcome to PopX
        </h1>
        <p className="text-[15px] text-[#8c9196] leading-relaxed mb-8">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
        <div className="flex flex-col gap-3">
          <button 
            className="w-full py-3.5 bg-[#6c25ff] text-white rounded-md text-sm font-semibold hover:bg-[#561cd9] transition-colors duration-200 cursor-pointer text-center"
            onClick={() => onNavigate('signup')}
          >
            Create Account
          </button>
          <button 
            className="w-full py-3.5 bg-[#6c25ff]/15 text-[#1a1d20] rounded-md text-sm font-semibold hover:bg-[#6c25ff]/25 transition-colors duration-200 cursor-pointer text-center"
            onClick={() => onNavigate('login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}