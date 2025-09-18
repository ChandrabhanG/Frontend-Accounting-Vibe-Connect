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
  const [mode, setMode] = useState("add"); // "add" | "edit" | "view"
  const [formData, setFormData] = useState({
    currency: "",
    date: "",
    rate: "",
    notes: "",
  });

  const [filters, setFilters] = useState({
    currency: "",
    rate: "",
    gainLoss: "",
    notes: "",
  });

  // 🔹 Dummy data
  const data = [
    { currency: "INR", rate: "5.6", gainLoss: "0.5", notes: "xyz" },
    { currency: "USD", rate: "1.0", gainLoss: "0.1", notes: "abc" },
    { currency: "EUR", rate: "0.9", gainLoss: "0.2", notes: "test" },
  ];

  // 🔹 Apply filters
  const filteredData = data.filter((row) => {
    return (
      row.currency.toLowerCase().includes(filters.currency.toLowerCase()) &&
      row.rate.toLowerCase().includes(filters.rate.toLowerCase()) &&
      row.gainLoss.toLowerCase().includes(filters.gainLoss.toLowerCase()) &&
      row.notes.toLowerCase().includes(filters.notes.toLowerCase())
    );
  });

  const handleEdit = (row) => {
    setFormData({
      currency: row.currency,
      date: "", // you can add real date if available
      rate: row.rate,
      notes: row.notes,
    });
    setMode("edit");
    setShowForm(true);
  };

  const handleView = (row) => {
    setFormData({
      currency: row.currency,
      date: "", // you can add real date if available
      rate: row.rate,
      notes: row.notes,
    });
    setMode("view");
    setShowForm(true);
  };

  const handleAdd = () => {
    setFormData({ currency: "", date: "", rate: "", notes: "" });
    setMode("add");
    setShowForm(true);
  };

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        {/* Left: Search + Add */}
        <div className="flex items-center gap-3">
          <button
            className="p-2 text-gray-600 hover:text-gray-800"
            onClick={() => setShowSearch((prev) => !prev)}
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

      {/* Show table only when form is hidden */}
      {!showForm && (
        <div className="overflow-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Action</th>
                <th className="px-3 py-2 text-left">Currency</th>
                <th className="px-3 py-2 text-left">Exchange Rate</th>
                <th className="px-3 py-2 text-left">Gain or Loss</th>
                <th className="px-3 py-2 text-left">Notes</th>
              </tr>

              {/* 🔹 Search Row */}
              {showSearch && (
                <tr className="bg-white border-b">
                  <td className="px-3 py-2"></td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Currency"
                      value={filters.currency}
                      onChange={(e) =>
                        setFilters({ ...filters, currency: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Rate"
                      value={filters.rate}
                      onChange={(e) =>
                        setFilters({ ...filters, rate: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Gain/Loss"
                      value={filters.gainLoss}
                      onChange={(e) =>
                        setFilters({ ...filters, gainLoss: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Notes"
                      value={filters.notes}
                      onChange={(e) =>
                        setFilters({ ...filters, notes: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                </tr>
              )}
            </thead>

            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((row, index) => (
                  <tr key={index} className="border-t">
                    <td className="px-4 py-2 flex gap-3 items-center">
                      <FiEdit2
                        className="text-blue-600 cursor-pointer"
                        title="Edit"
                        onClick={() => handleEdit(row)}
                      />
                      <FiEye
                        className="text-gray-600 cursor-pointer"
                        title="view"
                        onClick={() => handleView(row)}
                      />
                    </td>
                    <td className="px-4 py-2 text-gray-700">{row.currency}</td>
                    <td className="px-4 py-2 text-gray-700">{row.rate}</td>
                    <td className="px-4 py-2 text-gray-700">{row.gainLoss}</td>
                    <td className="px-4 py-2 text-gray-700">{row.notes}</td>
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

      {/* Inline Form */}
      {showForm && (
        <div className="border rounded-md bg-white shadow-md p-6">
          <h3 className="text-md font-semibold mb-4">
            {mode === "add"
              ? "Add Currency Adjustment"
              : mode === "edit"
              ? "Edit Currency Adjustment"
              : "View Currency Adjustment"}
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Currency */}
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Currency</label>
              <select
                className="border rounded-md px-3 py-2 text-sm flex-1"
                value={formData.currency}
                disabled={mode === "view"}
                onChange={(e) =>
                  setFormData({ ...formData, currency: e.target.value })
                }
              >
                <option value="">Select Currency</option>
                <option>INR</option>
                <option>USD</option>
                <option>EUR</option>
              </select>
            </div>

            {/* Date */}
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">
                Date of Adjustment
              </label>
              <input
                type="date"
                className="flex-1 border px-3 py-2 rounded-md"
                value={formData.date}
                disabled={mode === "view"}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />
            </div>

            {/* Notes */}
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Notes</label>
              <input
                type="text"
                placeholder="Enter notes"
                className="flex-1 border px-3 py-2 rounded-md"
                value={formData.notes}
                disabled={mode === "view"}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
              />
            </div>

            {/* Exchange Rate */}
            <div className="flex items-center ">
              <label className="w-40 text-sm font-medium ">Exchange Rate</label>
              <input
                type="number"
                placeholder="Enter exchange rate"
                className="flex-1 border px-3 py-2 rounded-md"
                value={formData.rate}
                disabled={mode === "view"}
                onChange={(e) =>
                  setFormData({ ...formData, rate: e.target.value })
                }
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
