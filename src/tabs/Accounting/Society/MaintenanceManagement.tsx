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
  const [showForm, setShowForm] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // Search filters
  const [search, setSearch] = useState({
    building: "",
    flat: "",
    owner: "",
    billing: "",
  });

  // Dummy table data
  const data = [
    { id: 1, building: "ABC", flat: "502", owner: "Aks", billing: "Pay" },
    { id: 2, building: "XYZ", flat: "101", owner: "Rohit", billing: "GPay" },
    { id: 3, building: "LMN", flat: "305", owner: "Sita", billing: "Cash" },
  ];

  // Filter data based on search
  const filteredData = data.filter((row) =>
    row.building.toLowerCase().includes(search.building.toLowerCase()) &&
    row.flat.toLowerCase().includes(search.flat.toLowerCase()) &&
    row.owner.toLowerCase().includes(search.owner.toLowerCase()) &&
    row.billing.toLowerCase().includes(search.billing.toLowerCase())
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

            {/* Form: Society Details */}
      {showForm && (     
 <form className="max-w-5xl mx-auto bg-white shadow-md rounded-md p-6 space-y-10">

      {/* Maintenance Fee Setup */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Maintenance Fee Setup</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Fee Type</label>
            <select className="flex-1 border px-2 py-1 rounded">
              <option>Monthly</option>
              <option>Quarterly</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Calculation Basis</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="900 sq.ft" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Rate</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Effective Date</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
        </div>
      </div>

      {/* Auto Bill Generation */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Auto Bill Generation</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Auto Invoice</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="INV-2025-A01-06" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Bill Title</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Amount</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="₹2250" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Date Range</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Description</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Include Penalties</label>
            <div className="flex gap-3">
              <label><input type="radio" name="penalty" /> Yes</label>
              <label><input type="radio" name="penalty" /> No</label>
            </div>
          </div>
        </div>
      </div>

      {/* Late Fee / Penalty Setup */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Late Fee / Penalty Setup</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Grace Period</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Penalty Type</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Penalty Amount</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="₹100" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Auto Apply</label>
            <div className="flex gap-3">
              <label><input type="radio" name="autoApply" /> Yes</label>
              <label><input type="radio" name="autoApply" /> No</label>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Collection */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Payment Collection</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Payment Mode</label>
            <select className="flex-1 border px-2 py-1 rounded">
              <option>UPI</option>
              <option>Bank Transfer</option>
              <option>Cash</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Receipt No.</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="RCPT-A01-0525" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Payment Date</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Amount Received</label>
            <div className="flex gap-3">
              <label><input type="radio" name="received" /> Yes</label>
              <label><input type="radio" name="received" /> No</label>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Collected By</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="Rahul Mehta" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Auto Generate Receipts</label>
            <div className="flex gap-3">
              <label><input type="checkbox" /></label>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Advance Amount Paid</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder=" " />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Remaining Advance Balance</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder=" " />
          </div>
        </div>
      </div>

      {/* Outstanding Dues Tracker */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Outstanding Dues Tracker</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Flat No.</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="A-101" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Resident Name</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="Amit Sharma" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Outstanding Amount</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="₹2345" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Due Since Date</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
        </div>
      </div>

      {/* Reminder Notifications */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Reminder Notifications</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Reminder Type</label>
            <input className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Frequency</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="2" />
          </div>
          <div className="flex items-center gap-3 col-span-2">
            <label className="w-40">Custom Message</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="₹100 for missed due date" />
          </div>
        </div>
      </div>

      {/* Maintenance Ledger */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Maintenance Ledger</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Transaction Type</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="Penalty" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Balance Type</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="Debit" />
          </div>
        </div>
      </div>

      {/* Exemption Handling */}
      <div>
        <h2 className="text-lg font-semibold bg-gray-200 text-center mb-4">Exemption Handling</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <label className="w-40">Flat No.</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="A-305" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Reason</label>
            <input className="flex-1 border px-2 py-1 rounded" placeholder="Renovation work" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Time Period</label>
            <input type="date" className="flex-1 border px-2 py-1 rounded" />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-40">Approval by Admin</label>
            <div className="flex gap-3">
              <label><input type="radio" name="approval" /> Yes</label>
              <label><input type="radio" name="approval" /> No</label>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center gap-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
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
                <th className="text-left px-3 py-2">Fee Type</th>
                <th className="text-left px-3 py-2">Penalties</th>
              </tr>

              {/* 👇 Search Row */}
              {showSearch && (
                <tr className="bg-white border-b">
                  <td className="px-3 py-2"></td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Building"
                      value={search.building}
                      onChange={(e) =>
                        setSearch({ ...search, building: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Flat"
                      value={search.flat}
                      onChange={(e) =>
                        setSearch({ ...search, flat: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Owner"
                      value={search.owner}
                      onChange={(e) =>
                        setSearch({ ...search, owner: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      placeholder="Search Billing"
                      value={search.billing}
                      onChange={(e) =>
                        setSearch({ ...search, billing: e.target.value })
                      }
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                </tr>
              )}
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((row) => (
                  <tr key={row.id} className="border-t">
                   <td className="px-4 py-2 flex gap-3 items-center">
  <FiEdit2
    className="text-blue-600 cursor-pointer"
    onClick={() => setShowForm(true)} // opens the form for editing
    title="Edit"
  />
  <FiEye
    className="text-gray-600 cursor-pointer"
    // onClick={() => alert(`Viewing details for ${row.building} - ${row.flat}`)} // simple view
     onClick={() => setShowForm(true)} // opens the form for editing
    title="View"
  />
</td>

                    <td className="px-4 py-2 text-gray-700">{row.building}</td>
                    <td className="px-4 py-2 text-gray-700">{row.flat}</td>
                    <td className="px-4 py-2 text-gray-700">{row.owner}</td>
                    <td className="px-4 py-2 text-gray-700">{row.billing}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center text-gray-500 py-4"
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
