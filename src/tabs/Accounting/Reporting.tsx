import React, { useState } from "react";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
} from "react-icons/fi";

const reportOptions = [
  {
    category: "Business Overview",
    items: [
      "Profit and Loss",
      "Cash Flow Statement",
      "Balance Sheet",
      "Movement of Equity",
    ],
  },
  {
    category: "Sales",
    items: [
      "Sales by Customer",
      "Sales by Item",
      "Sales by Sales Person",
      "Sales Summary",
    ],
  },
];

const tableData = [
  { reportName: "XYZ", type: "abc", createdBy: "PQR" },
  { reportName: "Revenue Report", type: "Sales", createdBy: "Admin" },
  { reportName: "Cash Flow", type: "Finance", createdBy: "Manager" },
];

const styles: { [key: string]: React.CSSProperties } = {
  container: { fontFamily: "Arial, sans-serif" },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  modalBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
    width: "400px",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  closeBtn: {
    border: "none",
    background: "none",
    fontSize: "18px",
    cursor: "pointer",
  },
  modalActions: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  proceedBtn: {
    background: "#4a6fb6",
    color: "white",
    padding: "8px 14px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  cancelBtn: {
    background: "#ccc",
    padding: "8px 14px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

const ReportingPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showCustomForm, setShowCustomForm] = useState(false);

  const [tabIndex, setTabIndex] = useState(0);

  // 🔍 Search filters
  const [filters, setFilters] = useState({
    reportName: "",
    type: "",
    createdBy: "",
  });

  // ✅ Apply filters
  const filteredData = tableData.filter(
    (row) =>
      row.reportName.toLowerCase().includes(filters.reportName.toLowerCase()) &&
      row.type.toLowerCase().includes(filters.type.toLowerCase()) &&
      row.createdBy.toLowerCase().includes(filters.createdBy.toLowerCase())
  );

  const handleProceed = () => {
    if (selectedReport) {
      setShowModal(false);
      setShowCustomForm(true);
    } else {
      alert("Please select a report type.");
    }
  };

  return (
    <div style={styles.container}>
      {!showCustomForm && tabIndex !== 4 &&(
        <>
          {/* Header with Search + Add */}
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
                onClick={() => setShowModal(true)}
              >
                Add
              </button>
            </div>

            {/* Pagination info */}
            <div className="flex items-center gap-3 text-gray-500 text-sm">
              <span>
                {filteredData.length > 0
                  ? `1-${filteredData.length} of ${filteredData.length}`
                  : `0-0 of 0`}
              </span>
              <button className="p-1 rounded hover:bg-gray-100">
                <FiChevronLeft size={18} />
              </button>
              <button className="p-1 rounded hover:bg-gray-100">
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-3 py-2 text-left">Action</th>
                  <th className="text-left px-3 py-2">Report Name</th>
                  <th className="text-left px-3 py-2">Type</th>
                  <th className="text-left px-3 py-2">Created By</th>
                </tr>

                {/* Search Row */}
                {showSearch && (
                  <tr className="bg-white border-b">
                    <td></td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        placeholder="Search Report Name"
                        className="w-full border px-2 py-1 rounded text-sm"
                        value={filters.reportName}
                        onChange={(e) =>
                          setFilters({ ...filters, reportName: e.target.value })
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        placeholder="Search Type"
                        className="w-full border px-2 py-1 rounded text-sm"
                        value={filters.type}
                        onChange={(e) =>
                          setFilters({ ...filters, type: e.target.value })
                        }
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        placeholder="Search Created By"
                        className="w-full border px-2 py-1 rounded text-sm"
                        value={filters.createdBy}
                        onChange={(e) =>
                          setFilters({ ...filters, createdBy: e.target.value })
                        }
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
                        <FiEdit2
                          className="text-blue-600 cursor-pointer"
                          title="Edit"
                           onClick={() => {
    setShowCustomForm(false);
    setShowModal(false);
    setTabIndex(4); // Go to Edit mode (tabIndex 4)
  }}
                        />
                        <FiEye
                          className="text-gray-600 cursor-pointer"
                          title="View"
                           onClick={() => {
    setShowCustomForm(false);
    setShowModal(false);
    setTabIndex(4); // Go to Edit mode (tabIndex 4)
  }}
                        />
                      </td>
                      <td className="px-4 py-2 text-gray-700">
                        {row.reportName}
                      </td>
                      <td className="px-4 py-2 text-gray-700">{row.type}</td>
                      <td className="px-4 py-2 text-gray-700">
                        {row.createdBy}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="text-center py-3 text-gray-500 italic"
                    >
                      No matching records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Modal */}
      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalBox}>
            <div style={styles.modalHeader}>
              <h3>New Custom Report</h3>
              <button
                style={styles.closeBtn}
                onClick={() => setShowModal(false)}
              >
                ✖
              </button>
            </div>

            <p>Select the report type to customize and create a new report.</p>

            <label>Account Type:</label>
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              style={{ width: "100%", padding: "6px", marginTop: "5px" }}
            >
              <option value="">-- Select Report --</option>
              {reportOptions.map((group, index) => (
                <optgroup key={index} label={group.category}>
                  {group.items.map((item, i) => (
                    <option key={i} value={item}>
                      {item}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div style={styles.modalActions}>
              <button style={styles.proceedBtn} onClick={handleProceed}>
                Proceed
              </button>
              <button
                style={styles.cancelBtn}
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Report Form */}
      {showCustomForm &&  (
        <div className="p-8 bg-white shadow rounded-md max-w ">
          <h2 className="text-xl font-semibold mb-4">Create Custom Report</h2>

      {/* Stepper Tabs */}
<div className="flex items-center justify-between mb-6">
  {["General", "Show / Hide Columns", "Report Layout", "Report Preferences"].map(
    (tab, idx) => (
      <div
        key={idx}
        className="flex-1 flex items-center"
      >
        {/* Circle Number */}
        <button
          onClick={() => setTabIndex(idx)}
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold 
            ${tabIndex === idx
              ? "bg-blue-600 text-white shadow"
              : "bg-gray-200 text-gray-600"
            }`}
        >
          {idx + 1}
        </button>

        {/* Tab Title */}
        <span
          className={`ml-2 text-sm font-medium ${
            tabIndex === idx ? "text-blue-600" : "text-gray-500"
          }`}
        >
          {tab}
        </span>

        {/* Connector line */}
        {idx < 3 && (
          <div className="flex-1 h-0.5 bg-gray-300 mx-3"></div>
        )}
      </div>
    )
  )}
</div>


          {/* Tab Content */}
          <div className="space-y-4">
            {tabIndex === 0 && (
              <div className="max-w-md space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Date Range
                  </label>
                  <input
                    type="text"
                    className="w-full border rounded px-3 py-2 text-sm"
                    placeholder="Enter date range"
                  />
                </div>
                <div>
                  <h2>Compare</h2>
                  <h2 className="block text font-medium mb-1">Compare Based on Preiod/Year</h2>
                  <label className="block text-sm font-medium mb-1">
                    Compare With
                  </label>
                  <select className="w-full border rounded px-3 py-2 text-sm">
                    <option>None</option>
                    <option>Previous Year</option>
                    <option>Last Period</option>
                  </select>
                </div>
              </div>
            )}

            {tabIndex === 1 && (
              <div className="flex gap-4">
                <div className="flex-1">
                  <h3 className="font-medium mb-2">Available Columns</h3>
                  <ul className="border rounded p-2 h-40 w-100">
                    <li className="px-2 py-1 hover:bg-gray-100 cursor-pointer">
                      Account Description
                    </li>
                    <li className="px-2 py-1 hover:bg-gray-100 cursor-pointer">
                      Year To Date
                    </li>
                  </ul>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-2">Selected Columns</h3>
                  <ul className="border rounded p-2 h-40 w-100">
                    <li className="px-2 py-1">Account (Reports)</li>
                    <li className="px-2 py-1">Total (Reports)</li>
                  </ul>
                </div>
              </div>
            )}

           {tabIndex === 2 && (
  <div className="flex gap-6">
    {/* Left Section - Form */}
    <div className="flex-1 space-y-4">
      {/* Checkboxes */}
      <h2 className="text-base font-semibold">Choose Details to Display</h2>
      <div className="grid grid-cols-2 gap-2">
        <label className="flex items-center gap-2">
          <input type="checkbox" className="form-checkbox" defaultChecked />
          Organization Name
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="form-checkbox" defaultChecked />
          Report Basis
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="form-checkbox" />
          Page Number
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="form-checkbox" defaultChecked />
          Generated By
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="form-checkbox" />
          Generated Date
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="form-checkbox" />
          Generated Time
        </label>
      </div>

      {/* Table Density */}
      <div>
        <h2 className="text-base font-semibold mb-1">Report Layout</h2>
        <label className="block text-sm font-medium mb-1">Table Density:</label>
        <select className="w-full border rounded px-3 py-2 text-sm">
          <option>Classic</option>
          <option>Comfortable</option>
          <option>Compact</option>
        </select>
      </div>

      {/* Resize checkbox */}
      <div className="flex items-center gap-2">
        <input type="checkbox" className="form-checkbox" defaultChecked />
        <span className="text-sm">
          Re-size the table and its font automatically to fit the content within
          the table.
        </span>
      </div>

      {/* Paper Size */}
      <div>
        <h2 className="text-base font-semibold mb-1">Paper Size</h2>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2">
            <input type="radio" name="paper" defaultChecked className="form-radio" />
            A4
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="paper" className="form-radio" />
            Letter
          </label>
        </div>
      </div>

      {/* Font Family */}
      <div>
        <label className="block text-sm font-medium mb-1">Font Family</label>
        <select className="w-full border rounded px-3 py-2 text-sm">
          <option>Ubuntu</option>
          <option>Arial</option>
          <option>Times New Roman</option>
          <option>Verdana</option>
        </select>
        <p className="text-xs text-gray-500 mt-1">
          Supports English and European languages. This font can also render
          Indian Rupees Symbol.
        </p>
      </div>

      {/* Margins */}
      <div>
        <h2 className="text-base font-semibold mb-1">Margins</h2>
        <div className="grid grid-cols-4 gap-2">
          <input
            type="number"
            step="0.1"
            placeholder="Top"
            className="border rounded px-2 py-1 text-sm"
            defaultValue={0.7}
          />
          <input
            type="number"
            step="0.1"
            placeholder="Bottom"
            className="border rounded px-2 py-1 text-sm"
            defaultValue={0.7}
          />
          <input
            type="number"
            step="0.1"
            placeholder="Left"
            className="border rounded px-2 py-1 text-sm"
            defaultValue={0.55}
          />
          <input
            type="number"
            step="0.1"
            placeholder="Right"
            className="border rounded px-2 py-1 text-sm"
            defaultValue={0.2}
          />
        </div>
      </div>
    </div>

    {/* Right Section - Preview */}
    <div className="w-1/2 border rounded p-6 text-center text-gray-600">
      <p className="text-lg font-semibold">vibe</p>
      <p className="mt-2">Basis: Accrual</p>
      <div className="mt-4 space-y-2 text-sm text-gray-400">
        <p>──────────</p>
        <p>──────────</p>
        <p>──────────</p>
        <p>──────────</p>
      </div>
    </div>
  </div>
)}


           {tabIndex === 3 && (
  <div className="flex gap-6">
    <div className="flex-1 space-y-4">
      {/* Report Name */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Report Name:
        </label>
        <input
          className="w-full border rounded px-3 py-2 text-sm"
          type="text"
        />
      </div>

      {/* Name in Export */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Name in Export:
        </label>
        <input
          className="w-full border rounded px-3 py-2 text-sm"
          type="text"
        />
      </div>

      {/* Report Description */}
      <div>
        <label className="block text-sm font-medium mb-1">
          Report Description:
        </label>
        <textarea
          className="w-full border rounded px-3 py-2 text-sm"
          rows={3}
        />
      </div>

      {/* Info Note */}
      <div className="bg-gray-50 border px-3 py-2 text-sm rounded flex items-start gap-2">
        <span className="text-yellow-500">💡</span>
        <p className="text-gray-600">
          You can use report descriptions to help you identify the details of the reports for your reference.
        </p>
      </div>

      {/* Configure Permissions */}
      <div>
        <h2 className="font-medium">Configure Permissions:</h2>
        <div className="bg-gray-50 border px-3 py-2">
        <label className="block text-sm font-medium mb-2 mt-2">
          Share This with
        </label>

        <div className="flex gap-3">
          <label className="flex items-center gap-2 border rounded px-3 py-2 cursor-pointer">
            <input type="radio" name="permissions" defaultChecked />
            <span className="flex items-center gap-1">
              Only Me <span className="text-gray-500">🔒</span>
            </span>
          </label>

          <label className="flex items-center gap-2 border rounded px-3 py-2 cursor-pointer">
            <input type="radio" name="permissions" />
            <span className="flex items-center gap-1">
              Only Selected Users & Roles <span className="text-gray-500">👥</span>
            </span>
          </label>

          <label className="flex items-center gap-2 border rounded px-3 py-2 cursor-pointer">
            <input type="radio" name="permissions" />
            <span className="flex items-center gap-1">
              Everyone <span className="text-gray-500">🌐</span>
            </span>
          </label>
        </div>
        </div>
      </div>
    </div>

    {/* Preview Box */}
    <div className="w-1/2 border rounded p-4 text-center text-gray-500">
      <p className="text-lg font-semibold">vibe</p>
      <p className="mt-2">Basis: Accrual</p>
    </div>
  </div>
)}
</div>


          {/* Footer */}
          <div className="mt-6 flex gap-3 justify-center">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Update
            </button>
            <button
              className="bg-gray-200 px-4 py-2 rounded"
              onClick={() => setShowCustomForm(false)}
            >
              Cancel
            </button>
          </div>

        </div>
      )}


     {tabIndex === 4 && (
  <div className="bg-white shadow rounded-md p-4">
    {/* Header */}
    <div className="flex justify-between items-center mb-4">
      <button className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded text-sm font-medium">
        Edit Customer Report ✏️
      </button>
      <button className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded text-sm font-medium">
        Export ↔
      </button>
    </div>

    {/* Report Preview */}
    <div className="border rounded overflow-hidden">
      <div className="text-center py-4">
        <p className="font-medium text-gray-600">vibe</p>
        <h2 className="text-lg font-semibold">demo</h2>
      </div>

      {/* Table */}
      <table className="w-full border-t text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left">ACCOUNT</th>
            <th className="px-4 py-2 text-right">29/06/2024 – 05/07/2024</th>
            <th className="px-4 py-2 text-right">29/06/2025 – 05/07/2025</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          <tr>
            <td className="px-4 py-2 font-medium">Beginning Cash Balance</td>
            <td className="px-4 py-2 text-right">0.00</td>
            <td className="px-4 py-2 text-right">0.00</td>
          </tr>

          <tr>
            <td className="px-4 py-2 font-semibold">Cash Flow from Operating Activities</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="pl-8 py-2 font-medium">Non-cash adjustments</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="pl-8 py-2 font-medium">Non-cash adjustments Total</td>
            <td className="text-right">0.00</td>
            <td className="text-right">0.00</td>
          </tr>

          {/* Example of blue clickable account rows */}
          <tr>
            <td className="pl-8 py-2 text-blue-600 cursor-pointer">Advance Tax</td>
            <td className="text-right text-blue-600">0.00</td>
            <td className="text-right text-blue-600">0.00</td>
          </tr>
          <tr>
            <td className="pl-8 py-2 text-blue-600 cursor-pointer">Accounts Payable</td>
            <td className="text-right text-blue-600">0.00</td>
            <td className="text-right text-blue-600">0.00</td>
          </tr>
          <tr>
            <td className="pl-8 py-2 text-blue-600 cursor-pointer">Employee Advance</td>
            <td className="text-right text-blue-600">0.00</td>
            <td className="text-right text-blue-600">0.00</td>
          </tr>
          <tr>
            <td className="pl-8 py-2 text-blue-600 cursor-pointer">Opening Balance Adjustments </td>
            <td className="text-right text-blue-600">0.00</td>
            <td className="text-right text-blue-600">0.00</td>
          </tr>
          <tr>
            <td className="pl-8 py-2 text-blue-600 cursor-pointer">Net Income </td>
            <td className="text-right text-blue-600">0.00</td>
            <td className="text-right text-blue-600">0.00</td>
          </tr>

          <tr>
            <td className="px-4 py-2 font-semibold">Net Cash Provieded By Operating Activities</td>
            <td className="text-right">0.00</td>
            <td className="text-right">0.00</td>
          </tr>
          <tr>
            <td className="pl-4 py-2 font-medium">Cash Flow from Investing Activities</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="pl-4 py-2">Net cash Provieded by Investing Activities</td>
            <td className="text-right">0.00</td>
            <td className="text-right">0.00</td>
          </tr>

          <tr>
            <td className="pl-4 py-2 font-medium">Cash Flow from Financing Activitie</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td className="pl-4 py-2">Net cash Provieded by Financing Activities</td>
            <td className="text-right">0.00</td>
            <td className="text-right">0.00</td>
          </tr>

          {/* ... repeat for other rows ... */}

          <tr>
            <td className="px-4 py-2 font-medium">Net Change in Cash </td>
            <td className="text-right">0.00</td>
            <td className="text-right">0.00</td>
          </tr>
          <tr>
            <td className="px-4 py-2 font-medium">Ending Cash Balance</td>
            <td className="text-right">0.00</td>
            <td className="text-right">0.00</td>
          </tr>
        </tbody>
      </table>

      {/* Footer note */}
      <div className="text-xs text-gray-500 px-4 py-2">
        **Amount is displayed in your base currency <span className="bg-green-200 text-green-800 px-1 rounded">INR</span>
      </div>
    </div>
    <div className="mt-6 flex gap-3 justify-center">
       <button
          onClick={() => setTabIndex(0)} // Go back to reports list
          className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium"
        >
          ← Back to Reports
        </button>
    </div>
  </div>
)} 
 
    </div>
  );
  
};


export default ReportingPage;
