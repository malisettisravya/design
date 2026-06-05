import React from 'react';

export default function ProfileScreen({ userData, onNavigate }) {
  return (
    <div className="h-full flex flex-col bg-[#f3f4f6]">
      <div className="bg-white border-b border-gray-200 px-4 py-4 flex items-center gap-3">
        <button 
          onClick={() => onNavigate('landing')} 
          className="text-gray-600 hover:text-black font-bold text-lg cursor-pointer px-1"
          title="Log out"
        >
          ←
        </button>
        <h2 className="text-[16px] font-semibold text-gray-800">Account Settings</h2>
      </div>

      <div className="p-4 flex-1">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200 border-dashed">
          <div className="relative w-16 h-16 rounded-full bg-gray-300 overflow-visible flex items-center justify-center border border-gray-200 shadow-sm">
            <span className="text-xl font-bold text-gray-600">
              {userData.name.charAt(0)}
            </span>
            <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#6c25ff] border border-white flex items-center justify-center cursor-pointer shadow">
              <span className="text-[10px] text-white">📷</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-base font-bold text-gray-900 leading-tight">{userData.name}</h3>
            <p className="text-xs text-gray-500">{userData.email}</p>
          </div>
        </div>

        <p className="text-[13px] text-gray-600 leading-relaxed bg-white p-3.5 rounded-lg border border-gray-200 shadow-xs mb-4">
          Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since The 1500s.
        </p>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center bg-white px-3.5 py-3 rounded-lg border border-gray-100 shadow-2xs">
            <span className="text-xs font-medium text-gray-400">Phone Number</span>
            <span className="text-xs font-semibold text-gray-800">{userData.phone}</span>
          </div>
          <div className="flex justify-between items-center bg-white px-3.5 py-3 rounded-lg border border-gray-100 shadow-2xs">
            <span className="text-xs font-medium text-gray-400">Company Name</span>
            <span className="text-xs font-semibold text-gray-800">{userData.agency}</span>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-gray-200 py-3 flex justify-around text-xs font-semibold text-gray-400">
        <span className="text-[#6c25ff] cursor-pointer">Profile</span>
        <span className="cursor-pointer opacity-50 hover:opacity-100" onClick={() => alert('Feature coming soon!')}>Security</span>
      </div>
    </div>
  );
}