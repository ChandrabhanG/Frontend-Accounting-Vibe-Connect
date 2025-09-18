import React, { useState } from "react";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
} from "react-icons/fi";

interface RowData {
  vendorId: string;
  name: string;
  period: string;
  createdOn: string;
  createdBy: string;
}

export default function CurrencyAdjustment() {
  const [showForm, setShowForm] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showBulkUpdate, setShowBulkUpdate] = useState(false);
  const [selectedRow, setSelectedRow] = useState<RowData | null>(null);

  // ✅ Dummy data
  const [data, setData] = useState<RowData[]>([
    { vendorId: "A-43", name: "ABC", period: "56", createdOn: "2025", createdBy: "xyz" },
    { vendorId: "B-21", name: "PQR", period: "30", createdOn: "2024", createdBy: "john" },
    { vendorId: "C-78", name: "LMN", period: "45", createdOn: "2023", createdBy: "amy" },
  ]);

  // ✅ Filters for search + form
  const [filters, setFilters] = useState<any>({
    vendorId: "",
    name: "",
    period: "",
    createdOn: "",
    createdBy: "",
    account: "",
    contact: "",
    startDate: "",
    endDate: "",
    minAmount: "",
    maxAmount: "",
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  // ✅ Apply search filters to table
  const filteredData = data.filter((row) =>
    row.vendorId.toLowerCase().includes(filters.vendorId.toLowerCase()) &&
    row.name.toLowerCase().includes(filters.name.toLowerCase()) &&
    row.period.toLowerCase().includes(filters.period.toLowerCase()) &&
    row.createdOn.toLowerCase().includes(filters.createdOn.toLowerCase()) &&
    row.createdBy.toLowerCase().includes(filters.createdBy.toLowerCase())
  );


  const [editMode, setEditMode] = useState(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);


const [formData, setFormData] = useState<RowData>({
  vendorId: "",
  name: "",
  period: "",
  createdOn: "",
  createdBy: "",
});    

const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };    

 const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editMode && editIndex !== null) {
      // ✅ Update row
      const updated = [...data];
      updated[editIndex] = formData;
      setData(updated);
    } else {
      // ✅ Add new row
      setData([...data, formData]);
    }

    // Reset form
    setFormData({ vendorId: "", name: "", period: "", createdOn: "", createdBy: "" });
    setShowForm(false);
    setEditMode(false);
    setEditIndex(null);
  };  

  // ✅ Bulk Update Page
  if (showBulkUpdate) {
    return (
      <div className="bg-white p-6 shadow rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Bulk Update Accounts in Transactions</h2>

        <div className="bg-green-50 border p-4 rounded mb-6">
          <p className="text-sm text-gray-700">
            <strong>Filtered based on</strong>
          </p>
          <ul className="text-sm mt-2 space-y-1">
            <li><strong>Account:</strong> {filters.account || "N/A"}</li>
            <li><strong>Contact:</strong> {filters.contact || "N/A"}</li>
            <li>
              <strong>Date Range:</strong>{" "}
              {filters.startDate || "N/A"} - {filters.endDate || "N/A"}
            </li>
            <li>
              <strong>Total Amount Range:</strong>{" "}
              {filters.minAmount || "0"} - {filters.maxAmount || "∞"}
            </li>
          </ul>

          <button
            className="text-blue-600 text-sm mt-2"
            onClick={() => setShowBulkUpdate(false)}
          >
            ← Back to List
          </button>
        </div>

        <p className="text-gray-500">
          No transactions (Invoices, Credit Notes, Purchase Orders, Expenses, Bills, Vendor Credits) available.  
          Please change the filter criteria and try again.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <button
            className="p-2 text-gray-600 hover:text-gray-800"
            onClick={() => setShowSearch((prev) => !prev)}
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

        {/* Pagination */}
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

      {/* ✅ Filter Transaction Form */}
      {showForm ? (
        <div className="border rounded-md bg-white shadow-md p-6">
          <h3 className="text-md font-semibold mb-4">Filter Transaction</h3>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Account */}
            <div className="flex items-center gap-2">
              <label className="w-32 text-sm font-medium">Account</label>
              <select
                name="account"
                value={filters.account}
                onChange={handleFilterChange}
                className="border rounded-md px-3 py-2 text-sm flex-1"
              >
                <option value="">Select Account</option>
                <option>Advance Tax</option>
                <option>Employee Advance</option>
              </select>
            </div>

            {/* Contact */}
            <div className="flex items-center gap-2">
              <label className="w-32 text-sm font-medium">Contact</label>
              <select
                name="contact"
                value={filters.contact}
                onChange={handleFilterChange}
                className="border rounded-md px-3 py-2 text-sm flex-1"
              >
                <option value="">Select Contact</option>
                <option>Mr. Mohit</option>
                <option>Mr. Raam</option>
                <option>Mr. Ram</option>
              </select>
            </div>

            {/* Date Range */}
            <div className="flex items-center gap-2">
              <label className="w-32 text-sm font-medium">Date Range</label>
              <input
                type="date"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
                className="flex-1 border px-3 py-2 rounded-md"
              />
              <input
                type="date"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
                className="flex-1 border px-3 py-2 rounded-md"
              />
            </div>

            {/* Amount Range */}
            <div className="flex items-center gap-2">
              <label className="w-32 text-sm font-medium">Total Amount Range</label>
              <input
                type="number"
                name="minAmount"
                value={filters.minAmount}
                onChange={handleFilterChange}
                placeholder="Enter min"
                className="flex-1 border px-3 py-2 rounded-md"
              />
              <input
                type="number"
                name="maxAmount"
                value={filters.maxAmount}
                onChange={handleFilterChange}
                placeholder="Enter max"
                className="flex-1 border px-3 py-2 rounded-md"
              />
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <button
              className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
              onClick={() => {
                setShowForm(false);
                setShowBulkUpdate(true);
              }}
            >
              Continue
            </button>
            <button
              className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        /* ✅ Table */
        <div className="overflow-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Action</th>
                <th className="px-3 py-2 text-left">Vendor ID</th>
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Payment Due Period</th>
                <th className="px-3 py-2 text-left">Created On</th>
                <th className="px-3 py-2 text-left">Created By</th>
              </tr>

              {/* 🔎 Search Row */}
              {showSearch && (
                <tr className="bg-white border-b">
                  <td></td>
                  {["vendorId", "name", "period", "createdOn", "createdBy"].map((field) => (
                    <td key={field} className="px-3 py-2">
                      <input
                        type="text"
                        name={field}
                        value={filters[field] || ""}
                        onChange={handleFilterChange}
                        placeholder={`Search ${field}`}
                        className="w-full border px-2 py-1 rounded text-sm"
                      />
                    </td>
                  ))}
                </tr>
              )}
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((row, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="px-4 py-2 flex gap-3 items-center">
  {/* ✏️ Edit Button */}
  <FiEdit2
    className="text-blue-600 cursor-pointer"
    title="Edit"
    onClick={() => {
      setFormData(row);   // Prefill form with this row data
      setEditIndex(idx);  // Track which row is being edited
      setEditMode(true);  // Enable edit mode
      setShowForm(true);  // Open form
    }}
  />

  {/* 👁 View Button */}
  <FiEye
    className="text-gray-600 cursor-pointer"
    title="view"
    onClick={() => {
      setSelectedRow(row);
      setShowBulkUpdate(true);
    }}
  />
</td>

                    <td className="px-4 py-2 text-gray-700">{row.vendorId}</td>
                    <td className="px-4 py-2 text-gray-700">{row.name}</td>
                    <td className="px-4 py-2 text-gray-700">{row.period}</td>
                    <td className="px-4 py-2 text-gray-700">{row.createdOn}</td>
                    <td className="px-4 py-2 text-gray-700">{row.createdBy}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center text-gray-500 py-4">
                    No results found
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
