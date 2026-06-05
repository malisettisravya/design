import React from 'react';

export default function LoginScreen({ userData, onNavigate }) {
  return (
    <div className="h-full flex flex-col justify-between px-5 pb-8 pt-10">
      <div>
        <h2 className="text-[24px] font-bold text-[#1a1d20] mb-1.5 tracking-tight">
          Signin to your<br />PopX account
        </h2>
        <p className="text-[14px] text-[#8c9196] mb-8">
          Enter your credentials to manage your dashboard.
        </p>

        <div className="flex flex-col gap-5">
          <div className="relative border border-gray-300 rounded-md px-3 py-2 bg-white focus-within:border-[#6c25ff] transition-colors">
            <label className="block text-[11px] font-medium text-gray-400 absolute -top-2 left-2 bg-white px-1">Email Address</label>
            <input type="email" placeholder="Enter email address" defaultValue={userData.email} className="w-full bg-transparent border-none text-sm text-gray-800 focus:outline-none pt-0.5 placeholder-gray-400" />
          </div>

          <div className="relative border border-gray-300 rounded-md px-3 py-2 bg-white focus-within:border-[#6c25ff] transition-colors">
            <label className="block text-[11px] font-medium text-gray-400 absolute -top-2 left-2 bg-white px-1">Password</label>
            <input type="password" placeholder="Enter password" defaultValue="password123" className="w-full bg-transparent border-none text-sm text-gray-800 focus:outline-none pt-0.5 placeholder-gray-400" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button 
          className="w-full py-3.5 bg-[#6c25ff] text-white rounded-md text-sm font-semibold hover:bg-[#561cd9] transition-colors duration-200 cursor-pointer text-center shadow-sm"
          onClick={() => onNavigate('profile')}
        >
          Login
        </button>
        <button 
          className="text-xs text-center text-gray-500 hover:underline cursor-pointer"
          onClick={() => onNavigate('landing')}
        >
          Cancel and Go Back
        </button>
      </div>
    </div>
  );
}