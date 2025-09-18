import React, { useState } from "react";
import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEdit2,
  FiEye,
} from "react-icons/fi";

export default function CurrencyAdjustment() {
  const [showForm, setShowForm] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // Mode: "add" | "edit" | "view"
  const [mode, setMode] = useState("add");

  // Track selected row
  const [selectedRow, setSelectedRow] = useState(null);

  // Static table data
  const [data] = useState([
    { id: 1, currency: "INR", rate: "5.6", gainLoss: "0.5", notes: "xyz" },
    { id: 2, currency: "USD", rate: "74.3", gainLoss: "1.2", notes: "abc" },
    { id: 3, currency: "EUR", rate: "80.2", gainLoss: "-0.3", notes: "test" },
  ]);

  // Search fields
  const [searchCurrency, setSearchCurrency] = useState("");
  const [searchRate, setSearchRate] = useState("");
  const [searchGainLoss, setSearchGainLoss] = useState("");
  const [searchNotes, setSearchNotes] = useState("");

  // Filter logic
  const filteredData = data.filter((item) => {
    return (
      item.currency.toLowerCase().includes(searchCurrency.toLowerCase()) &&
      item.rate.toLowerCase().includes(searchRate.toLowerCase()) &&
      item.gainLoss.toLowerCase().includes(searchGainLoss.toLowerCase()) &&
      item.notes.toLowerCase().includes(searchNotes.toLowerCase())
    );
  });

  // Handlers
  const handleAdd = () => {
    setMode("add");
    setSelectedRow(null);
    setShowForm(true);
  };

  const handleEdit = (row) => {
    setMode("edit");
    setSelectedRow(row);
    setShowForm(true);
  };

  const handleView = (row) => {
    setMode("view");
    setSelectedRow(row);
    setShowForm(true);
  };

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
            onClick={handleAdd}
          >
            Add
          </button>
        </div>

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

      {/* Table */}
      {!showForm && (
        <div className="overflow-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Action</th>
                <th className="px-3 py-2 text-left">Account Name</th>
                <th className="px-3 py-2 text-left">Account Code</th>
                <th className="px-3 py-2 text-left">Account Type</th>
                <th className="px-3 py-2 text-left">Documents</th>
              </tr>

              {showSearch && (
                <tr className="bg-white border-b">
                  <td className="px-3 py-2"></td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={searchCurrency}
                      onChange={(e) => setSearchCurrency(e.target.value)}
                      placeholder="Search Currency"
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={searchRate}
                      onChange={(e) => setSearchRate(e.target.value)}
                      placeholder="Search Rate"
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={searchGainLoss}
                      onChange={(e) => setSearchGainLoss(e.target.value)}
                      placeholder="Search Gain/Loss"
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={searchNotes}
                      onChange={(e) => setSearchNotes(e.target.value)}
                      placeholder="Search Notes"
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                </tr>
              )}
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="px-4 py-2 flex gap-3 items-center">
                      <FiEdit2
                        className="text-blue-600 cursor-pointer"
                        title="Edit"
                        onClick={() => handleEdit(item)}
                      />
                      <FiEye
                        className="text-gray-600 cursor-pointer"
                        title="view"
                        onClick={() => handleView(item)}
                      />
                    </td>
                    <td className="px-4 py-2 text-gray-700">{item.currency}</td>
                    <td className="px-4 py-2 text-gray-700">{item.rate}</td>
                    <td className="px-4 py-2 text-gray-700">
                      {item.gainLoss}
                    </td>
                    <td className="px-4 py-2 text-gray-700">{item.notes}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-4 text-center text-gray-400"
                  >
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="border rounded-md bg-white shadow-md p-6">
          <h3 className="text-md font-semibold mb-4">
            {mode === "add"
              ? "Add Account"
              : mode === "edit"
              ? "Edit Account"
              : "View Account"}
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Account Type</label>
              <select
                className="border rounded-md px-3 py-2 text-sm flex-1"
                disabled={mode === "view"}
                defaultValue={selectedRow?.currency || ""}
              >
                <option value="">Select Account</option>
                <option>INR</option>
                <option>USD</option>
                <option>EUR</option>
              </select>
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Account Name</label>
              <input
                type="text"
                className="flex-1 border px-3 py-2 rounded-md"
                disabled={mode === "view"}
                defaultValue={selectedRow?.currency || ""}
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Account Code</label>
              <input
                type="text"
                placeholder="Enter code"
                className="flex-1 border px-3 py-2 rounded-md"
                disabled={mode === "view"}
                defaultValue={selectedRow?.rate || ""}
              />
            </div>

            <div className="flex items-center ">
              <label className="w-40 text-sm font-medium">Description</label>
              <input
                type="text"
                placeholder="Enter description"
                className="flex-1 border px-3 py-2 rounded-md"
                disabled={mode === "view"}
                defaultValue={selectedRow?.notes || ""}
              />
            </div>
          </div>

          <div className="flex justify-center gap-4">
            {mode !== "view" && (
              <button className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">
                Continue
              </button>
            )}
            <button
              className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400"
              onClick={() => setShowForm(false)}
            >
              {mode === "view" ? "Close" : "Cancel"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
