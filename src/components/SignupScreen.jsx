import React from 'react';

export default function SignupScreen({ userData, setUserData, onNavigate }) {
  return (
    <div className="h-full flex flex-col justify-between px-5 pb-8 pt-10">
      <div>
        <h2 className="text-[24px] font-bold text-[#1a1d20] mb-1.5 tracking-tight">
          Create your<br />PopX account
        </h2>
        <p className="text-[14px] text-[#8c9196] mb-6">
          Fill in the details below to get started.
        </p>

        <div className="flex flex-col gap-4">
          <div className="relative border border-gray-300 rounded-md px-3 py-1.5 bg-white focus-within:border-[#6c25ff] transition-colors">
            <label className="block text-[11px] font-medium text-[#6c25ff] absolute -top-2 left-2 bg-white px-1">Full Name<span className="text-red-500">*</span></label>
            <input type="text" value={userData.name} onChange={(e) => setUserData({...userData, name: e.target.value})} className="w-full bg-transparent border-none text-sm text-gray-800 focus:outline-none pt-1" />
          </div>

          <div className="relative border border-gray-300 rounded-md px-3 py-1.5 bg-white focus-within:border-[#6c25ff] transition-colors">
            <label className="block text-[11px] font-medium text-gray-400 absolute -top-2 left-2 bg-white px-1">Phone number<span className="text-red-500">*</span></label>
            <input type="text" value={userData.phone} onChange={(e) => setUserData({...userData, phone: e.target.value})} className="w-full bg-transparent border-none text-sm text-gray-800 focus:outline-none pt-1" />
          </div>

          <div className="relative border border-gray-300 rounded-md px-3 py-1.5 bg-white focus-within:border-[#6c25ff] transition-colors">
            <label className="block text-[11px] font-medium text-gray-400 absolute -top-2 left-2 bg-white px-1">Email address<span className="text-red-500">*</span></label>
            <input type="email" value={userData.email} onChange={(e) => setUserData({...userData, email: e.target.value})} className="w-full bg-transparent border-none text-sm text-gray-800 focus:outline-none pt-1" />
          </div>

          <div className="relative border border-gray-300 rounded-md px-3 py-1.5 bg-white focus-within:border-[#6c25ff] transition-colors">
            <label className="block text-[11px] font-medium text-gray-400 absolute -top-2 left-2 bg-white px-1">Password<span className="text-red-500">*</span></label>
            <input type="password" placeholder="••••••••" className="w-full bg-transparent border-none text-sm text-gray-800 focus:outline-none pt-1 placeholder-gray-300" />
          </div>

          <div className="relative border border-gray-300 rounded-md px-3 py-1.5 bg-white focus-within:border-[#6c25ff] transition-colors">
            <label className="block text-[11px] font-medium text-gray-400 absolute -top-2 left-2 bg-white px-1">Company name</label>
            <input type="text" value={userData.agency} onChange={(e) => setUserData({...userData, agency: e.target.value})} className="w-full bg-transparent border-none text-sm text-gray-800 focus:outline-none pt-1" />
          </div>

          <div className="mt-2">
            <label className="block text-[13px] font-medium text-[#1a1d20] mb-2">Are you an Agency?<span className="text-red-500">*</span></label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700">
                <input type="radio" name="agency_opt" defaultChecked className="accent-[#6c25ff] w-4 h-4" /> Yes
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700">
                <input type="radio" name="agency_opt" className="accent-[#6c25ff] w-4 h-4" /> No
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button 
          className="w-full py-3.5 bg-[#6c25ff] text-white rounded-md text-sm font-semibold hover:bg-[#561cd9] transition-colors duration-200 cursor-pointer text-center shadow-md"
          onClick={() => onNavigate('profile')}
        >
          Create Account
        </button>
        <button 
          className="text-xs text-center text-gray-500 hover:underline cursor-pointer"
          onClick={() => onNavigate('login')}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}