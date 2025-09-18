import React, { useState } from "react";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
} from "react-icons/fi";

export default function SocietyMasterSetup() {
  const [showForm, setShowForm] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // track mode (add / edit / view)
  const [mode, setMode] = useState<"add" | "edit" | "view" | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  // Search filters
  const [filters, setFilters] = useState({
    building: "",
    flatNumber: "",
    owner: "",
    billing: "",
  });

  // Sample table data
  const tableData = [
    { building: "XYZ", flatNumber: "502", owner: "kk", billing: "gpay" },
    { building: "ABC", flatNumber: "101", owner: "John", billing: "cash" },
    { building: "LMN", flatNumber: "305", owner: "Priya", billing: "upi" },
  ];

  // Handle filter input change
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value.toLowerCase() }));
  };

  // Filter rows
  const filteredData = tableData.filter((row) => {
    return (
      row.building.toLowerCase().includes(filters.building) &&
      row.flatNumber.toLowerCase().includes(filters.flatNumber) &&
      row.owner.toLowerCase().includes(filters.owner) &&
      row.billing.toLowerCase().includes(filters.billing)
    );
  });

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <button
            className="p-2 text-gray-600 hover:text-gray-800"
            onClick={() => setShowSearch(!showSearch)}
          >
            <FiSearch size={20} />
          </button>
          <button
            className="border px-4 py-2 rounded text-gray-700 bg-gray-50 hover:bg-gray-100"
            onClick={() => {
              setShowForm(true);
              setMode("add");
              setSelectedRecord(null);
            }}
          >
            Add
          </button>
        </div>

        {/* Right: Pagination */}
        {!showForm && (
          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <span>{`1-${filteredData.length} of ${filteredData.length}`}</span>
            <button className="p-1 rounded hover:bg-gray-100">
              <FiChevronLeft size={18} />
            </button>
            <button className="p-1 rounded hover:bg-gray-100">
              <FiChevronRight size={18} />
            </button>
          </div>
        )}
      </div>




      {/* Form */}
      {showForm && (
        <form className="max-w-5xl mx-auto bg-white shadow-md rounded-md p-6 space-y-10">
          {/* <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">
            {mode === "add"
              ? "Add New Record"
              : mode === "edit"
              ? "Edit Record"
              : "View Record"}
          </h2> */}

          {/* Owner / Resident Profile */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Owner/Resident Profile</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Full Name:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Building Code:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Flat Number:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Ownership Type:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Flat Area:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Occupancy Status:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Date Of Possession:</label>
        <input type="date" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Parking Slot Allotted:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
    </div>
  </div>

  {/* Contact Information */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Contact Information</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Contact Name:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Mobile Number:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Email Address:</label>
        <input type="email" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Alternate Number:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Author No.:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">KYC Documents:</label>
        <input type="checkbox" className="mt-1" />
      </div>
    </div>
  </div>

  {/* Payment & Billing Preferences */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Payment & Billing Preferences</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Auto Bill Generator:</label>
        <input type="checkbox" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Billing Frequency:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Charge Head:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Rate Type:</label>
        <input type="text" className="flex-1 border px-2 py-1 rounded" />
      </div>
      {/* add other fields similarly */}
    </div>
  </div>


  {/* Ownership History */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Ownership History</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4"><label className="w-40" >Flat Number</label><input className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Owner Name</label><input className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Ownership Start Date</label><input type="date" className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Ownership End Date</label><input type="date" className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Transfer Date</label><input type="date" className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Transfer Reason</label><input className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Transfer Mode</label><input className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Transfer Approval</label><input className="flex-1 border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Document Upload</label><input type="file" className="flex-1 border px-2 py-1 rounded" /></div>
    </div>
  </div>

  {/* Maintenance Payment Status */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Maintenance Payment Status</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4"><label className="w-40">Billing Period</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Bill Amount</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Due Date</label><input type="date" className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Payment Date</label><input type="date" className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Amount Paid</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Status</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Payment Receipts</label><input type="file" className="w-full border px-2 py-1 rounded" /></div>
    </div>
  </div>

  {/* Parking Allotment */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Parking Allotment</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4"><label className="w-40">Parking Slot No.</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Vehicle Type</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Vehicle No.</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Allotment Date</label><input type="date" className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Allotment Type</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Linked Maintenance</label><input className="w-full border px-2 py-1 rounded" /></div>
    </div>
  </div>

  {/* Document Settings */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Document Settings</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-2"><label className="w-40">Auto Generated</label><input type="checkbox" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Document Name</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Linked Module</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-2"><label className="w-40">Approval Required</label><input type="checkbox" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Format Type</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Date of Possession</label><input type="date" className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Upload Document</label><input type="file" className="w-full border px-2 py-1 rounded" /></div>
    </div>
  </div>

  {/* Managerial & Secretarial Services */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Managerial & Secretarial Services</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4"><label className="w-40">Meeting Agenda</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Meeting Type</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Meeting Date</label><input type="date" className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Technical Issue Tracker</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Issue Status</label><input className="w-full border px-2 py-1 rounded" /></div>
      <div className="flex items-center gap-4"><label className="w-40">Statutory Compliance</label><input className="w-full border px-2 py-1 rounded" /></div>
    </div>
  </div>

  {/* Submit Button */}
  <div className="flex justify-center gap-4">
    <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
      Submit
    </button>
    <button
                onClick={() => setShowForm(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
  </div>
        </form>
      )}




      {/* Table */}
      {!showForm && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Action</th>
                <th className="text-left px-3 py-2">Building</th>
                <th className="text-left px-3 py-2">Flat Number</th>
                <th className="text-left px-3 py-2">Owner/Resident Details</th>
                <th className="text-left px-3 py-2">Payment & Billing</th>
              </tr>

              {showSearch && (
                <tr className="bg-white border-b">
                  <td className="px-3 py-2"></td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="building"
                      placeholder="Search Building"
                      value={filters.building}
                      onChange={handleFilterChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="flatNumber"
                      placeholder="Search Flat Number"
                      value={filters.flatNumber}
                      onChange={handleFilterChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="owner"
                      placeholder="Search Owner"
                      value={filters.owner}
                      onChange={handleFilterChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="billing"
                      placeholder="Search Billing"
                      value={filters.billing}
                      onChange={handleFilterChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                </tr>
              )}
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((row, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="px-4 py-2 flex gap-3 items-center">
                      {/* Edit */}
                      <FiEdit2
                        className="text-blue-600 cursor-pointer"
                        title="Edit"
                        onClick={() => {
                          setShowForm(true);
                          setMode("edit");
                          setSelectedRecord(row);
                        }}
                      />
                      {/* View */}
                      <FiEye
                        className="text-gray-600 cursor-pointer"
                        title="view"
                        onClick={() => {
                          setShowForm(true);
                          setMode("view");
                          setSelectedRecord(row);
                        }}
                      />
                    </td>
                    <td className="px-4 py-2 text-gray-700">{row.building}</td>
                    <td className="px-4 py-2 text-gray-700">
                      {row.flatNumber}
                    </td>
                    <td className="px-4 py-2 text-gray-700">{row.owner}</td>
                    <td className="px-4 py-2 text-gray-700">{row.billing}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center text-gray-500 py-4 italic"
                  >
                    No matching records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
