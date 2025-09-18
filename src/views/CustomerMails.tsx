import React, { useState } from 'react';
import { ChevronDown, AlertTriangle } from 'lucide-react';

const CustomerMails = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownOptions = [
    'Outlook',
    'Zoho Mail',
    'Link with work account'
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-[#D9D9D9] px-4 py-3 flex justify-between items-center">
          <h2 className="text-gray-800 font-medium">System Mails</h2>
          
          {/* Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 focus:outline-none"
            >
              <span className="text-sm">Link Email Account</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            
            {isDropdownOpen && (
              <div className="absolute -right-2 top-full mt-4 bg-[#D9D9D9] border border-gray-300 rounded-lg shadow-lg z-10 min-w-48">
                {dropdownOptions.map((option, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-[#7991BB] hover:text-white cursor-pointer first:rounded-t-lg last:rounded-b-lg"
                    onClick={() => {
                      setIsDropdownOpen(false);
                      // Handle option selection here
                    }}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* Content */}
        <div className="px-8 py-12 flex flex-col items-center justify-center text-center bg-[#EDEDED]">
          <div className="flex items-center gap-2 text-orange-500">
            <AlertTriangle className="w-5 h-5" />
            <span className="text-gray-700">No emails sent.</span>
          </div>
        </div>
      </div>
      
      {/* Overlay to close dropdown when clicking outside */}
      {isDropdownOpen && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </div>
  );
};

export default CustomerMails;