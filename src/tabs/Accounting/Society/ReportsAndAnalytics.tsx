import React, { useState } from "react";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
} from "react-icons/fi";

export default function SocietyMasterSetup() {
  // Toggle form visibility
  const [showForm, setShowForm] = useState(true);

  // Form data state
  const [formData, setFormData] = useState({
    societyName: "",
    registrationNumber: "",
    noOfBuildings: "",
    flatsPerBuilding: "",
    financialYearStart: "",
    financialYearEnd: "",
  });


  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    setShowForm(false); // Hide form after submission

    

  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      {/* Header: Search + Add */}
      {/* <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <button className="p-2 text-gray-600 hover:text-gray-800">
            <FiSearch size={20} />
          </button>
          <button
            className="border px-4 py-2 rounded text-gray-700 bg-gray-50 hover:bg-gray-100"
            onClick={() => setShowForm(true)}
          >
            Add
          </button>
        </div>

        {!showForm && (
          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <span>1-2 of 2</span>
            <button className="p-1 rounded hover:bg-gray-100">
              <FiChevronLeft size={18} />
            </button>
            <button className="p-1 rounded hover:bg-gray-100">
              <FiChevronRight size={18} />
            </button>
          </div>
        )}
      </div> */}

      {/* Form: Society Details */}
      {showForm && (
 <form className="max-w-6xl mx-auto bg-white shadow-md rounded-md p-6 space-y-10">
  {/* Income Reports */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Income Reports</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Date Range</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Financial Year</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Building</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Flat</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Member Name</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Category</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Payment Date</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Payment Mode</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Receipt Number </label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Remarks</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Amount Received</label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Due Amount</label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
    </div>
  </div>

  {/* Expense Reports */}
  <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Expense Reports</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Date Range</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Vendor Name</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Expense Category</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Payment Date</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Amount Paid</label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Payment Mode</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Document</label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Remarks</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
    </div>
  </div>

  {/* Balance Sheet */}
 <div>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Balance Sheet</h2>

    {/* Filters */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Date</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Building</label>
        <select className="flex-1 border p-2 rounded">
          <option>Select Building</option>
          <option>Building A</option>
          <option>Building B</option>
        </select>
      </div>
    </div>
    </div>

    {/* Asset Category */}
<div>
  <div className="flex justify-between bg-gray-200 font-semibold px-4 py-2">
    <span>Asset Category</span>
    <span>Input</span>
  </div>
  <div className="divide-y border">
    {[
      "Cash In Hand",
      "Bank Balance",
      "Fixed Deposits",
      "Receivables (Auto)",
      "Prepaid Expenses",
      "Vendor Advance Payment",
      "Other Investments",
      "Other Tangible Assets",
    ].map((label, i) => (
      <div key={i} className="flex items-center justify-between px-4 py-2">
        <label>{label}</label>
        <input
          type="number"
          className="border p-2 rounded w-40 text-right"
          defaultValue={0}
        />
      </div>
    ))}
    <div className="flex items-center justify-between px-4 py-2 font-semibold bg-gray-100">
      <label>Total Assets</label>
      <input
        type="number"
        className="border p-2 rounded w-40 text-right bg-gray-50"
        defaultValue={0}
        readOnly
      />
    </div>
  </div>
</div>

{/* Liability Category */}
<div>
  <div className="flex justify-between bg-gray-200 font-semibold px-4 py-2">
    <span>Liability Category</span>
    <span>Input</span>
  </div>
  <div className="divide-y border">
    {[
      "Member Deposits / Sinking Fund",
      "Advance Maintenance Collected",
      "Vendor Payables",
      "Statutory Dues (TDS, GST, Property)",
      "Loan Outstanding",
      "Audit / Legal Provisions",
      "Other Liabilities",
    ].map((label, i) => (
      <div key={i} className="flex items-center justify-between px-4 py-2">
        <label>{label}</label>
        <input
          type="number"
          className="border p-2 rounded w-40 text-right"
          defaultValue={0}
        />
      </div>
    ))}
    <div className="flex items-center justify-between px-4 py-2 font-semibold bg-gray-100">
      <label>Total Liability</label>
      <input
        type="number"
        className="border p-2 rounded w-40 text-right bg-gray-50"
        defaultValue={0}
        readOnly
      />
    </div>
  </div>




  </div>
  {/* Equity / Capital */}
<div>
  <div className="flex justify-between bg-gray-200 font-semibold px-4 py-2">
    <span>Equity / Capital</span>
    <span>Input</span>
  </div>
  <div className="divide-y border">
    {[
      "Opening Fund Balance",
      "Current Year Surplus / Deficit",
      "Reserves & Special Funds",
    ].map((label, i) => (
      <div key={i} className="flex items-center justify-between px-4 py-2">
        <label>{label}</label>
        <input
          type="number"
          className="border p-2 rounded w-40 text-right"
          defaultValue={0}
        />
      </div>
    ))}
    <div className="flex items-center justify-between px-4 py-2 font-semibold bg-gray-100">
      <label>Total Equity</label>
      <input
        type="number"
        className="border p-2 rounded w-40 text-right bg-gray-50"
        defaultValue={0}
        readOnly
      />
    </div>
  </div>
</div>

  {/* Profit & Loss */}
  <section>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Profit & Loss</h2>

    {/* Filters */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Date</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Building</label>
        <select className="flex-1 border p-2 rounded">
          <option>Select Building</option>
          <option>Building A</option>
          <option>Building B</option>
        </select>
      </div>
    </div>
  </section>

  

  {/* Income Section */}
  <div>
    <div className="flex justify-between bg-gray-200 font-semibold px-4 py-2">
      <span>Income</span>
      <span>Input</span>
    </div>
    <div className="divide-y border">
      {[
        "Maintenance Charges",
        "Parking Fees",
        "Rental Income",
        "Interest on Fixed",
        "Penalty / Late Fees",
        "Facility Booking Charges",
        "Donations / Grants",
        "Other Income",
      ].map((label, i) => (
        <div key={i} className="flex items-center justify-between px-4 py-2">
          <label>{label}</label>
          <input
            type="number"
            className="border p-2 rounded w-40 text-right"
            defaultValue={0}
          />
        </div>
      ))}
      {/* Total Income */}
      <div className="flex items-center justify-between px-4 py-2 font-semibold bg-gray-100">
        <label>Total Income</label>
        <input
          type="number"
          className="border p-2 rounded w-40 text-right bg-gray-50"
          defaultValue={0}
          readOnly
        />
      </div>
    </div>
  </div>

  {/* Expenditure Section */}
  <div>
    <div className="flex justify-between bg-gray-200 font-semibold px-4 py-2">
      <span>Expenditure</span>
      <span>Input</span>
    </div>
    <div className="divide-y border">
      {[
        "Security",
        "Housekeeping / Cleaning",
        "Electricity",
        "Water Supply",
        "Repairs & Maintenance",
        "Staff Salaries",
        "Office/Admin Expenses",
        "Insurance Premiums",
        "Statutory Payments",
        "Event Expenses",
        "Professional Fees",
        "Other Custom Expense",
      ].map((label, i) => (
        <div key={i} className="flex items-center justify-between px-4 py-2">
          <label>{label}</label>
          <input
            type="number"
            className="border p-2 rounded w-40 text-right"
            defaultValue={0}
          />
        </div>
      ))}
      {/* Total Expenditure */}
      <div className="flex items-center justify-between px-4 py-2 font-semibold bg-gray-100">
        <label>Total Expenditure</label>
        <input
          type="number"
          className="border p-2 rounded w-40 text-right bg-gray-50"
          defaultValue={0}
          readOnly
        />
      </div>
    </div>
  </div>

  {/* Maintenance Due Report */}
  <section>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Maintenance Due Report</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Building</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Flat</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Owner Name</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Billing Period</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Amount Paid</label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Amount Due</label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Payment Status</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Remarks</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
    </div>
  </section>

  {/* Forecasting */}
  <section>
    <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Forecasting</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex items-center gap-4">
        <label className="w-40">Category</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Expected Amount</label>
        <input type="number" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Frequency</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Start Date</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">End Date</label>
        <input type="date" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4">
        <label className="w-40">Basis/Assumption</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
      <div className="flex items-center gap-4 ">
        <label className="w-40">Remarks</label>
        <input type="text" className="flex-1 border p-2 rounded" />
      </div>
    </div>
  </section>

  {/* Submit */}
  <div className="flex justify-center gap-4">
    <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
      Submit
    </button>
     {/* <button
                onClick={() => setShowForm(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button> */}
    
  </div>
</form>



      )}

      {/* Table */}
      {/* {!showForm && (
        <div className="overflow-x-auto">
          <table className="w-full bg-white border rounded shadow-sm text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Action</th>
                <th className="text-left px-3 py-2">Building</th>
                <th className="text-left px-3 py-2">Financial Year</th>
                <th className="text-left px-3 py-2">Monthly Budget</th>
                <th className="text-left px-3 py-2">Approval Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="px-4 py-2 flex gap-3 items-center">
                  <FiEdit2 className="text-blue-600 cursor-pointer" />
                  <FiEye className="text-gray-600 cursor-pointer" />
                </td>
                <td className="px-4 py-2 text-gray-700">--</td>
                <td className="px-4 py-2 text-gray-700">--</td>
                <td className="px-4 py-2 text-gray-700">--</td>
                <td className="px-4 py-2 text-gray-700">--</td>
              </tr>
            </tbody>
          </table>
        </div>
      )} */}
    </div>
  );
}
