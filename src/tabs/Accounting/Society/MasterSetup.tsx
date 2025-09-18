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

  // Static dummy data (replace with API later)
  const [societies] = useState([
    {
      societyDetails: "abc",
      buildingFlat: "b-502",
      chartAccount: "566",
      maintenance: "Monthly",
    },
    {
      societyDetails: "xyz",
      buildingFlat: "a-101",
      chartAccount: "777",
      maintenance: "Quarterly",
    },
  ]);

  // Search state
  const [searchTerms, setSearchTerms] = useState({
    societyDetails: "",
    buildingFlat: "",
    chartAccount: "",
    maintenance: "",
  });

  // Handle search input changes
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearchTerms((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Filtered records
  const filteredSocieties = societies.filter(
    (s) =>
      s.societyDetails
        .toLowerCase()
        .includes(searchTerms.societyDetails.toLowerCase()) &&
      s.buildingFlat
        .toLowerCase()
        .includes(searchTerms.buildingFlat.toLowerCase()) &&
      s.chartAccount
        .toLowerCase()
        .includes(searchTerms.chartAccount.toLowerCase()) &&
      s.maintenance
        .toLowerCase()
        .includes(searchTerms.maintenance.toLowerCase())
  );

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {/* Header: Search + Add */}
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

        {!showForm && (
          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <span>
              {filteredSocieties.length > 0
                ? `1-${filteredSocieties.length} of ${filteredSocieties.length}`
                : "0-0 of 0"}
            </span>
            <button className="p-1 rounded hover:bg-gray-100">
              <FiChevronLeft size={18} />
            </button>
            <button className="p-1 rounded hover:bg-gray-100">
              <FiChevronRight size={18} />
            </button>
          </div>
        )}
      </div>




    {/* Form: Society Details------- */}
      {showForm && (
<form className="max-w-6xl mx-auto bg-white p-6 rounded shadow space-y-8">

  {/* === Society Details === */}
  <h2 className="text-lg font-semibold bg-gray-200 text-center">Society Details</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      { label: 'Society Name' },
      { label: 'Registration Number' },
      { label: 'No. of Buildings' },
      { label: 'Flats per Building' },
      { label: 'Financial Year Start', type: 'date' },
      { label: 'Financial Year End', type: 'date' }
    ].map(({ label, type = 'text' }) => (
      <div key={label} className="flex items-center gap-2">
        <label className="w-40 text-sm font-medium">{label}</label>
        <input type={type} className="flex-1 border px-3 py-2 rounded" />
      </div>
    ))}
  </div>

  {/* === Building / Flats Details === */}
  <h2 className="text-lg font-semibold bg-gray-200 text-center">Building / Flats Details</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      'Building Frequency',
      'Number of Floors',
      'Common Facilities',
      'Flat Number',
      'Flat Type',
      'Square Foot Area',
      'Building Association',
      'Initial Owner',
      'Occupancy Status'
    ].map(label => (
      <div key={label} className="flex items-center gap-2">
        <label className="w-40 text-sm font-medium">{label}</label>
        <input className="flex-1 border px-3 py-2 rounded" />
      </div>
    ))}
  </div>

  {/* === Chart of Accounts === */}
  <h2 className="text-lg font-semibold bg-gray-200 text-center">Chart of Accounts</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      'Account Name',
      'Account Code',
      'Account Type',
      'Category',
      'Opening Balance',
      'Balance Type',
      'Transaction Type',
      'Linked Bank Account'
    ].map(label => (
      <div key={label} className="flex items-center gap-2">
        <label className="w-40 text-sm font-medium">{label}</label>
        <input className="flex-1 border px-3 py-2 rounded" />
      </div>
    ))}

    {/* TDS Deductable */}
    <div className="flex items-center gap-2">
      <label className="w-40 text-sm font-medium">TDS Deductable</label>
      <div className="flex gap-3">
        <label><input type="radio" name="tds" /> Yes</label>
        <label><input type="radio" name="tds" /> No</label>
      </div>
    </div>

    {/* GST Application */}
    <div className="flex items-center gap-2">
      <label className="w-40 text-sm font-medium">GST Application</label>
      <div className="flex gap-3">
        <label><input type="radio" name="gst" /> Yes</label>
        <label><input type="radio" name="gst" /> No</label>
      </div>
    </div>
  </div>

  {/* === Maintenance Categories === */}
  <h2 className="text-lg font-semibold bg-gray-200 text-center">Maintenance Categories</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      'Category Name',
      'Charge Code ID',
      'Billing Frequency',
      'Application Buildings',
      'Rate Type',
      'Rate Amount',
      'Applies To',
      'Account Linked'
    ].map(label => (
      <div key={label} className="flex items-center gap-2">
        <label className="w-40 text-sm font-medium">{label}</label>
        <input className="flex-1 border px-3 py-2 rounded" />
      </div>
    ))}
  </div>

  {/* === Bank Accounts === */}
  <h2 className="text-lg font-semibold bg-gray-200 text-center">Bank Accounts</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      'Bank Name',
      'Account Number',
      'IFSC Code',
      'Account Type'
    ].map(label => (
      <div key={label} className="flex items-center gap-2">
        <label className="w-40 text-sm font-medium">{label}</label>
        <input className="flex-1 border px-3 py-2 rounded" />
      </div>
    ))}
  </div>

  {/* === Staff Master === */}
  <h2 className="text-lg font-semibold bg-gray-200 text-center">Staff Master</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      'Staff Name',
      'Role',
      'Salary',
      'Contact Info'
    ].map(label => (
      <div key={label} className="flex items-center gap-2">
        <label className="w-40 text-sm font-medium">{label}</label>
        <input className="flex-1 border px-3 py-2 rounded" />
      </div>
    ))}
  </div>

  {/* === Document Settings === */}
  <h2 className="text-lg font-semibold bg-gray-200 text-center">Document Settings</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {[
      'Share Certificate Number',
      'Transfer Register',
      'Share Register',
      'I&I Registers',
      'Nomination Register',
      'Member Document Scrutiny',
      'Member Document Database',
      'Meeting Minutes'
    ].map(label => (
      <div key={label} className="flex items-center gap-2">
        <label className="w-40 text-sm font-medium">{label}</label>
        <input type={label.includes('Register') ? 'file' : 'text'} className="flex-1 border px-3 py-2 rounded" />
      </div>
    ))}
  </div>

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






      {/* === TABLE === */}
      {!showForm && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Action</th>
                <th className="text-left px-3 py-2">Society Details</th>
                <th className="text-left px-3 py-2">Building and Flat</th>
                <th className="text-left px-3 py-2">Chart of Account</th>
                <th className="text-left px-3 py-2">Maintenance Categories</th>
              </tr>

              {showSearch && (
                <tr className="bg-white border-b">
                  <td className="px-3 py-2"></td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="societyDetails"
                      placeholder="Search Society"
                      value={searchTerms.societyDetails}
                      onChange={handleSearchChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="buildingFlat"
                      placeholder="Search Building/Flat"
                      value={searchTerms.buildingFlat}
                      onChange={handleSearchChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="chartAccount"
                      placeholder="Search Chart Account"
                      value={searchTerms.chartAccount}
                      onChange={handleSearchChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="maintenance"
                      placeholder="Search Maintenance"
                      value={searchTerms.maintenance}
                      onChange={handleSearchChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                </tr>
              )}
            </thead>

            <tbody>
              {filteredSocieties.length > 0 ? (
                filteredSocieties.map((s, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-4 py-2 flex gap-3 items-center">
                      {/* Edit button */}
                      <FiEdit2
                        className="text-blue-600 cursor-pointer"
                        title="Edit"
                        onClick={() => {
                          setShowForm(true);
                          setMode("edit");
                          setSelectedRecord(s); 
                        }}
                      />
                      {/* View button */}
                      <FiEye
                        className="text-gray-600 cursor-pointer"
                        title="view"
                        onClick={() => {
                          setShowForm(true);
                          setMode("view");
                          setSelectedRecord(s);
                        }}
                      />
                    </td>
                    <td className="px-4 py-2 text-gray-700">
                      {s.societyDetails}
                    </td>
                    <td className="px-4 py-2 text-gray-700">
                      {s.buildingFlat}
                    </td>
                    <td className="px-4 py-2 text-gray-700">
                      {s.chartAccount}
                    </td>
                    <td className="px-4 py-2 text-gray-700">
                      {s.maintenance}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    No records found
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
