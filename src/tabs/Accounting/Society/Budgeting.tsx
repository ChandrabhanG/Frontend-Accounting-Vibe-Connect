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

  // 🔍 Search filters state
  const [filters, setFilters] = useState({
    building: "",
    financialYear: "",
    monthlyBudget: "",
    approvalStatus: "",
  });

  // Sample table data
  const tableData = [
    {
      building: "abc",
      financialYear: "2025",
      monthlyBudget: "2500",
      approvalStatus: "pending",
    },
    {
      building: "xyz",
      financialYear: "2024",
      monthlyBudget: "3000",
      approvalStatus: "approved",
    },
    {
      building: "pqr",
      financialYear: "2025",
      monthlyBudget: "2800",
      approvalStatus: "rejected",
    },
  ];

  // Budget vs Actual state
  const [budgetData, setBudgetData] = useState([
    {
      category: "Maintenance Income",
      budgeted: "15,00,000",
      actual: "14,50,000",
      variance: "-50,000",
      variancePct: "-3.33%",
    },
    {
      category: "Parking Charges",
      budgeted: "1,25,000",
      actual: "1,00,000",
      variance: "-25,000",
      variancePct: "-20.00%",
    },
  ]);

  // Add new row in Budget vs Actual
  const handleAddRow = () => {
    const newRow = {
      category: "New Category",
      budgeted: "0",
      actual: "0",
      variance: "0",
      variancePct: "0%",
    };
    setBudgetData([...budgetData, newRow]);
  };

  // Apply filters
  const filteredData = tableData.filter((row) => {
    return (
      row.building.toLowerCase().includes(filters.building.toLowerCase()) &&
      row.financialYear.toLowerCase().includes(filters.financialYear.toLowerCase()) &&
      row.monthlyBudget.toLowerCase().includes(filters.monthlyBudget.toLowerCase()) &&
      row.approvalStatus.toLowerCase().includes(filters.approvalStatus.toLowerCase())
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
            onClick={() => setShowForm(true)}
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
        <form className="max-w-6xl mx-auto bg-white shadow-md rounded-md p-6 space-y-10">
          {/* Annual Budget Setup */}
          <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Annual Budget Setup</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <label className="w-40">Financial Year</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Building</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Category Type</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Category Name</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Frequency</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Planned Amount</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Added By</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Created Date</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Last Modified Date</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2 ">
            <label className="w-40">Note</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
        </div>
      </div>

          {/* Monthly Allocation */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Monthly Allocation</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <label className="w-40">Monthly Allocation</label>
            <select className="flex-1 border px-2 py-1 rounded">
              <option>Select</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Month</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Allocated Amount</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2 ">
            <label className="w-40">Note</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Auto Recalculate</label>
            <div className="flex gap-3">
              <label><input type="checkbox" /></label>
            </div>
          </div>
        </div>
      </div>

          {/* Budget vs Actual Comparison */}
          <div className="border rounded-md shadow-md mt-6">
            <div className="bg-gray-200 px-4 py-2 font-semibold text-gray-700 rounded-t-md">
              Budget vs Actual Comparison
            </div>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-4 py-2 border">Category</th>
                  <th className="px-4 py-2 border">Budgeted</th>
                  <th className="px-4 py-2 border">Actual</th>
                  <th className="px-4 py-2 border">Variance(₹)</th>
                  <th className="px-4 py-2 border">Variance(%)</th>
                </tr>
              </thead>
              <tbody>
                {budgetData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border">{row.category}</td>
                    <td className="px-4 py-2 border">{row.budgeted}</td>
                    <td className="px-4 py-2 border">{row.actual}</td>
                    <td className="px-4 py-2 border">{row.variance}</td>
                    <td className="px-4 py-2 border">{row.variancePct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-4 py-2">
              <button
                type="button"
                onClick={handleAddRow}
                className="px-4 py-2 bg-gray-100 border rounded hover:bg-gray-200"
              >
                Add
              </button>
            </div>
          </div>

           {/* Revision History */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Revision History</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <label className="w-40">Revision ID</label>
            <input className="flex-1 border px-2 py-1 rounded" disabled />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Budget Type</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Category Name</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Previous Budget</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Revised Budget</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Variance</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Revised By</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2 ">
            <label className="w-40">Document</label>
            <input type="file" className="flex-1 border px-2 py-1 rounded" />
          </div>
        </div>
      </div>

      {/* Reminder Notifications */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Reminder Notifications</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <label className="w-40">Reminder Title</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Reminder Type</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Trigger Day</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Auto Reminder Frequency</label>
            <input type="checkbox" className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Custom Message</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Communication Channel</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Status</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Repeat Until</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
        </div>
      </div>

      {/* Forecasting */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Forecasting</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <label className="w-40">Forecast Type</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Financial Year</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Forecast Period</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Start Month</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">End Month</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Category</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Reference Period</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Forecasted Amount</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <label className="w-40">Note</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
        </div>
      </div>

          {/* Submit */}
          <div className="flex justify-center gap-4">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Submit
            </button>
            <button
              type="button"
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
                <th className="px-3 py-2 text-left">Building</th>
                <th className="px-3 py-2 text-left">Financial Year</th>
                <th className="px-3 py-2 text-left">Monthly Budget</th>
                <th className="px-3 py-2 text-left">Approval Status</th>
              </tr>

              {/* 🔍 Search Row */}
              {showSearch && (
                <tr className="bg-white border-b">
                  <td></td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Building"
                      className="w-full border px-2 py-1 rounded text-sm"
                      value={filters.building}
                      onChange={(e) =>
                        setFilters({ ...filters, building: e.target.value })
                      }
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Financial Year"
                      className="w-full border px-2 py-1 rounded text-sm"
                      value={filters.financialYear}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          financialYear: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Monthly Budget"
                      className="w-full border px-2 py-1 rounded text-sm"
                      value={filters.monthlyBudget}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          monthlyBudget: e.target.value,
                        })
                      }
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Approval Status"
                      className="w-full border px-2 py-1 rounded text-sm"
                      value={filters.approvalStatus}
                      onChange={(e) =>
                        setFilters({
                          ...filters,
                          approvalStatus: e.target.value,
                        })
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
                      <FiEdit2 className="text-blue-600 cursor-pointer"
                      onClick={() => setShowForm(true)} // opens the form for editing
                       title="Edit" />
                      <FiEye className="text-gray-600 cursor-pointer"
                      onClick={() => setShowForm(true)} // opens the form for editing
                     title="Edit" />
                    </td>
                    <td className="px-4 py-2">{row.building}</td>
                    <td className="px-4 py-2">{row.financialYear}</td>
                    <td className="px-4 py-2">{row.monthlyBudget}</td>
                    <td className="px-4 py-2">{row.approvalStatus}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-3 text-gray-500">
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
