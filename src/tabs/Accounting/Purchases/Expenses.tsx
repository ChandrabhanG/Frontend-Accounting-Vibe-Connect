import React, { useState } from "react";
import { FiSearch, FiUpload, FiTag } from "react-icons/fi";

export default function RecordExpensePage() {
  const [activeTab, setActiveTab] = useState("expense");

  return (
    <div className="p-6 bg-white rounded shadow-md">
      {/* Tabs */}
      <div className="flex border-b mb-6">
        {["expense", "mileage", "bulk"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === tab
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600"
            }`}
          >
            {tab === "expense"
              ? "Record Expense"
              : tab === "mileage"
              ? "Record Mileage"
              : "Bulk Add Expenses"}
          </button>
        ))}
      </div>

      {/* Form */}
      {activeTab === "expense" && (
        <form className="grid grid-cols-2 gap-6">
          {/* Left Form */}
          <div className="space-y-4">
            {/* Paid Through */}
            <div>
              <label className="block text-sm font-medium text-red-600">
                Paid Through *
              </label>
              <div className="flex">
                <select className="flex-1 border rounded-l px-3 py-2">
                  <option>Select an account</option>
                  <option>Bank Account</option>
                  <option>Cash</option>
                </select>
              </div>
            </div>

            {/* Vendor */}
            <div>
              <label className="block text-sm font-medium">Vendor</label>
              <div className="flex">
               <select className="flex-1 border rounded-l px-3 py-2">
                  <option>Select or add a Vendor</option>
                </select>
                <button
                  type="button"
                  className="px-3 border bg-blue-500 text-white rounded-r"
                >
                  <FiSearch />
                </button>
              </div>
            </div>

            {/* Invoice */}
            <div>
              <label className="block text-sm font-medium">Invoice#</label>
              <input type="text" className="w-full border px-3 py-2 rounded" />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium">Notes</label>
              <textarea
                maxLength={500}
                placeholder="Max. 500 characters"
                className="w-full border px-3 py-2 rounded"
              />
            </div>

            {/* Customer */}
            <div>
              <label className="block text-sm font-medium">Customer Name</label>
              <div className="flex">
                <select className="flex-1 border rounded-l px-3 py-2">
                  <option>Select or add a customer</option>
                </select>
                <button
                  type="button"
                  className="px-3 border bg-blue-500 text-white rounded-r"
                >
                  <FiSearch />
                </button>
              </div>
            </div>

            {/* Reporting Tags */}
            <div>
              <label className="block text-sm font-medium">Reporting Tags</label>
              <button type="button" className="text-blue-600 flex items-center gap-1">
                <FiTag /> Associate Tags
              </button>
            </div>
          </div>

          {/* Upload Box */}
          <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-md p-6 text-center">
            <p className="text-sm text-gray-500 mb-2">
              Maximum file size allowed is 10MB
            </p>
            <button className="flex items-center gap-2 bg-gray-100 border px-4 py-2 rounded hover:bg-gray-200">
              <FiUpload /> Upload your Files
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
