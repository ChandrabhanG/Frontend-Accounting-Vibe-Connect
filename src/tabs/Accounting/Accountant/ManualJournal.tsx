import React, { useState } from "react";
import {
  FiEdit2,
  FiEye,
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { ChevronDown } from "lucide-react";

interface Journal {
  id: number;
  journal: string;
  reference: string;
  status: string;
  notes: string;
  amount: number;
  createdOn: string;
  createdBy: string;
  company?: {
    name: string;
    address: string;
    mobile: string;
    email: string;
  };
  entries?: {
    account: string;
    contact: string;
    debit: string;
    credit: string;
  }[];
}

export default function ManualJournal() {
  const [journals, setJournals] = useState<Journal[]>([
    {
      id: 1,
      journal: "Sales",
      reference: "REF-001",
      status: "Published",
      notes: "Monthly",
      amount: 15000,
      createdOn: "2025-09-14",
      createdBy: "abc@email.com",
      company: {
        name: "Vibe",
        address: "Maharashtra, India",
        mobile: "8104484733",
        email: "mehersejal538@gmail.com",
      },
      entries: [
        { account: "Advance Tax", contact: "Mr. Mohit", debit: "100.00", credit: "" },
        { account: "Employee Advance", contact: "Mr. Raam", debit: "", credit: "100.00" },
      ],
    },
    {
      id: 2,
      journal: "Purchase Journal",
      reference: "REF-002",
      status: "Draft",
      notes: "Office supplies",
      amount: 25000,
      createdOn: "2025-09-15",
      createdBy: "admin@email.com",
    },
    
    
  ]);


  // 👇 Add new states
const [editMode, setEditMode] = useState(false);
const [editIndex, setEditIndex] = useState<number | null>(null);

// ✅ Update handleSave
const handleSave = () => {
  if (editMode && editIndex !== null) {
    // Update existing journal
    const updated = [...journals];
    updated[editIndex] = {
      ...updated[editIndex],
      journal: form.journal,
      reference: form.reference,
      status: form.status,
      notes: form.notes,
      amount: Number(form.amount),
      createdOn: form.date,
      createdBy: form.createdBy,
    };
    setJournals(updated);
  } else {
    // Add new journal
    const newJournal: Journal = {
      id: journals.length + 1,
      journal: form.journal,
      reference: form.reference,
      status: form.status,
      notes: form.notes,
      amount: Number(form.amount),
      createdOn: form.date,
      createdBy: form.createdBy,
    };
    setJournals([...journals, newJournal]);
  }

  // Reset
  setForm({
    date: "2025-09-15",
    journal: "",
    reference: "",
    notes: "",
    amount: 0,
    status: "Draft",
    createdBy: "",
    journalType: true,
  });
  setShowForm(false);
  setEditMode(false);
  setEditIndex(null);
};


  const [showForm, setShowForm] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState<Journal | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // 🔎 Search filters per column
  const [filters, setFilters] = useState({
    journal: "",
    reference: "",
    status: "",
    notes: "",
    amount: "",
    createdOn: "",
    createdBy: "",
  });

  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  // Handle input change for form
  const [form, setForm] = useState({
    date: "2025-09-15",
    journal: "",
    reference: "",
    notes: "",
    amount: 0,
    status: "Draft",
    createdBy: "",
    journalType: true,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // const handleSave = () => {
  //   const newJournal: Journal = {
  //     id: journals.length + 1,
  //     journal: form.journal,
  //     reference: form.reference,
  //     status: form.status,
  //     notes: form.notes,
  //     amount: Number(form.amount),
  //     createdOn: form.date,
  //     createdBy: form.createdBy,
  //   };
  //   setJournals([...journals, newJournal]);
  //   setShowForm(false);
  // };

  // Handle search input
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  // Apply filtering
  const filteredJournals = journals.filter((j) => {
    return (
      j.journal.toLowerCase().includes(filters.journal.toLowerCase()) &&
      j.reference.toLowerCase().includes(filters.reference.toLowerCase()) &&
      j.status.toLowerCase().includes(filters.status.toLowerCase()) &&
      j.notes.toLowerCase().includes(filters.notes.toLowerCase()) &&
      (filters.amount === "" ||
        j.amount.toString().includes(filters.amount)) &&
      j.createdOn.toLowerCase().includes(filters.createdOn.toLowerCase()) &&
      j.createdBy.toLowerCase().includes(filters.createdBy.toLowerCase())
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredJournals.length / rowsPerPage) || 1;
  const paginatedJournals = filteredJournals.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <div className="flex min-h-screen">
      {/* ✅ Sidebar only in VIEW MODE */}
      {selectedJournal && (
        <aside className="w-60 bg-gray-100 border-r p-4">
          <h2 className="font-semibold text-lg mb-6">Setup ▸ Accounting</h2>
          <div className="space-y-2">
            <button className="w-full text-left px-2 py-1 rounded hover:bg-gray-200">
              All Manual Journal
            </button>
            <button className="w-full text-left px-2 py-1 rounded hover:bg-gray-200">
              Period: All
            </button>
            <label className="flex items-center gap-2 px-2 py-1">
              <input type="checkbox" /> {selectedJournal.createdOn}
            </label>
          </div>
        </aside>
      )}

      {/* Main content */}
      <div className="flex-1 p-1 overflow-auto">
        {/* ✅ LIST / TABLE MODE */}
        {!showForm && !selectedJournal && (
          <div className="bg-white shadow rounded-lg p-4">
            {/* Toolbar */}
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

              {/* Pagination */}
              <div className="flex items-center gap-3 text-gray-500 text-sm">
                <span>
                  {filteredJournals.length === 0
                    ? "0"
                    : `${(page - 1) * rowsPerPage + 1}-${Math.min(
                        page * rowsPerPage,
                        filteredJournals.length
                      )}`}{" "}
                  of {filteredJournals.length}
                </span>
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
            </div>



            {/* Table */}
            <div className="overflow-auto">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">Action</th>
                    <th className="p-2 text-left">Journal</th>
                    <th className="p-2 text-left">Reference</th>
                    <th className="p-2 text-left">Status</th>
                    <th className="p-2 text-left">Notes</th>
                    <th className="p-2 text-left">Amount</th>
                    <th className="p-2 text-left">Created On</th>
                    <th className="p-2 text-left">Created By</th>
                  </tr>

                  {/* 🔎 Search Row */}
                  {showSearch && (
                    <tr className="bg-white border-b">
                      <td></td>
                      {Object.keys(filters).map((key) => (
                        <td key={key} className="px-3 py-2">
                          <input
                            type="text"
                            name={key}
                            value={filters[key as keyof typeof filters]}
                            onChange={handleFilterChange}
                            placeholder={`Search ${key}`}
                            className="w-full border px-2 py-1 rounded text-sm"
                          />
                        </td>
                      ))}
                    </tr>
                  )}
                </thead>
                <tbody>
                  {paginatedJournals.length > 0 ? (
                    paginatedJournals.map((j) => (
                      <tr key={j.id} className="border-t">
                        <td className="px-4 py-2 flex gap-3 items-center">
                          <FiEdit2
  className="text-blue-600 cursor-pointer"
  title="edit"
  onClick={() => {
    setForm({
      date: j.createdOn,
      journal: j.journal,
      reference: j.reference,
      notes: j.notes,
      amount: j.amount,
      status: j.status,
      createdBy: j.createdBy,
      journalType: true,
    });
    setEditIndex(journals.findIndex((x) => x.id === j.id));
    setEditMode(true);
    setShowForm(true);
  }}
/>

                          <FiEye
                            className="text-gray-600 cursor-pointer"
                            onClick={() => setSelectedJournal(j)}
                            title="view"
                          />
                        </td>
                        <td className="px-4 py-2">{j.journal}</td>
                        <td className="px-4 py-2">{j.reference}</td>
                        <td className="px-4 py-2">{j.status}</td>
                        <td className="px-4 py-2">{j.notes}</td>
                        <td className="px-4 py-2">₹{j.amount}</td>
                        <td className="px-4 py-2">{j.createdOn}</td>
                        <td className="px-4 py-2">{j.createdBy}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="text-center text-gray-500 py-4">
                        No results found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>




            
          </div>
        )}

        {/* ✅ FORM MODE */}
        {showForm && !selectedJournal && (
                  // Form View
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
  {/* Date */}
  <div className="flex items-center gap-2">
    <label className="w-32 text-sm text-gray-700">Date</label>
    <input
      type="date"
      name="date"
      value={form.date}
      onChange={handleChange}
      className="flex-1 border p-2 rounded"
    />
  </div>

  {/* Journal */}
  <div className="flex items-center gap-2">
    <label className="w-32 text-sm text-gray-700">Journal</label>
    <input
      name="journal"
      placeholder="Journal"
      value={form.journal}
      onChange={handleChange}
      className="flex-1 border p-2 rounded"
    />
  </div>

  {/* Reference */}
  <div className="flex items-center gap-2">
    <label className="w-32 text-sm text-gray-700">Reference</label>
    <input
      name="reference"
      placeholder="Reference"
      value={form.reference}
      onChange={handleChange}
      className="flex-1 border p-2 rounded"
    />
  </div>

  {/* Notes */}
  <div className="flex items-center gap-2">
    <label className="w-32 text-sm text-gray-700">Notes</label>
    <input
      name="notes"
      placeholder="Notes"
      value={form.notes}
      onChange={handleChange}
      className="flex-1 border p-2 rounded"
    />
  </div>
    {/* Amount */}
<div className="flex items-center gap-2">
  <label className="w-32 text-sm text-gray-700">Amount</label>
  <input
    type="number"
    name="amount"
    value={form.amount}
    onChange={handleChange}
    className="flex-1 border p-2 rounded"
  />
</div>

  {/* Cash Based Journal */}
  <div className="flex items-center gap-2">
    <label className="w-32 text-sm text-gray-700">Cash Based Journal</label>
    <input
      type="checkbox"
      name="journalType"
      checked={form.journalType}
      onChange={handleChange}
      className="h-4 w-4"
    />
  </div>



  {/* Currency */}
  <div className="flex items-center gap-2">
    <label className="w-32 text-sm text-gray-700">Currency</label>
    <input
      value="INR"
      disabled
      className="flex-1 border p-2 rounded bg-gray-100"
    />
  </div>
</div>


            {/* Account Table */}
            <div className="border rounded overflow-hidden">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2">Account</th>
                    <th className="p-2">Description</th>
                    <th className="p-2">Contact</th>
                    <th className="p-2">Debits</th>
                    <th className="p-2">Credits</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2">
                      <select className="border rounded w-full p-1">
                        <option>Select Account</option>
                      </select>
                    </td>
                    <td className="p-2">
                      <input className="border rounded w-full p-1" placeholder="Description" />
                    </td>
                    <td className="p-2">
                      <select className="border rounded w-full p-1">
                        <option>Select Contact</option>
                      </select>
                    </td>
                    <td className="p-2">
                      <input type="number" className="border rounded w-full p-1" />
                    </td>
                    <td className="p-2">
                      <input type="number" className="border rounded w-full p-1" />
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="p-2">
                <button className="text-blue-600 hover:underline text-sm">+ Add New Row</button>
              </div>
            </div>

            {/* Upload & Totals */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
  <label htmlFor="fileUpload" className="text-sm text-gray-700">
    Upload Document
  </label>
  <div className="border-2 border-dashed rounded h-32 flex items-center justify-center text-gray-400 cursor-pointer">
    <label
      htmlFor="fileUpload"
      className="w-full h-full flex items-center justify-center cursor-pointer"
    >
      Click to Upload 
    </label>
    <input
      id="fileUpload"
      type="file"
      className="hidden"
      onChange={(e) => console.log(e.target.files)}
    />
  </div>
</div>

              <div className="bg-gray-50 p-4 rounded border space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sub Total</span>
                  <span>0.00</span>
                  <span>0.00</span>
                </div>
                <div className="flex justify-between text-sm font-semibold">
                  <span>Total (₹)</span>
                  <span>0.00</span>
                  <span>0.00</span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4">
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

{selectedJournal && (
  <div className="mt-6 bg-white shadow p-6 rounded">
    {/* Header */}
    <div className="flex justify-between items-start mb-8">
      {/* Company Info */}
      {selectedJournal.company && (
        <div className="text-sm space-y-1">
          <p className="font-semibold text-base">{selectedJournal.company.name}</p>
          <p>{selectedJournal.company.address}</p>
          <p>{selectedJournal.company.mobile}</p>
          <p>{selectedJournal.company.email}</p>
        </div>
      )}

      {/* Right Side (Customize + Journal Info) */}
      <div className="flex flex-col items-end gap-3">
        {/* Customize Dropdown */}
        <div className="relative">
          <button
            className="border px-3 py-1 rounded bg-gray-50 hover:bg-gray-100 flex items-center gap-1"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            Customize <ChevronDown size={16} />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-1 w-44 bg-white border rounded shadow-lg z-10">
              <button className="w-full text-left px-3 py-2 hover:bg-gray-100">
                Standard Template
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-100">
                Change Template
              </button>
              <button className="w-full text-left px-3 py-2 hover:bg-gray-100">
                Edit Template
              </button>
            </div>
          )}
        </div>

        {/* Journal Info */}
        <div className="text-right">
          <h1 className="text-3xl text-blue-800 font-light tracking-wide">JOURNAL</h1>
          <p className="text-gray-600 mt-1">#{selectedJournal.id}</p>
          <div className="mt-4 text-sm space-y-1">
            <p>
              <span className="font-medium">Date:</span> {selectedJournal.createdOn}
            </p>
            <p>
              <span className="font-medium">Amount:</span> ₹{selectedJournal.amount}
            </p>
            <p>
              <span className="font-medium">Reference No:</span> {selectedJournal.reference}
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Notes & Period */}
    <div className="flex justify-between text-sm mb-6">
      <p>
        <span className="font-medium">Notes:</span> {selectedJournal.notes}
      </p>
      {/* <p>
        <span className="font-medium">Period:</span>{" "}
        {selectedJournal.period || "All"}
      </p> */}
    </div>

    {/* Entries */}
    {selectedJournal.entries && (
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-3 py-2 text-left">Account</th>
              <th className="px-3 py-2 text-left">Contact</th>
              <th className="px-3 py-2 text-right">Debits</th>
              <th className="px-3 py-2 text-right">Credits</th>
            </tr>
          </thead>
          <tbody>
            {selectedJournal.entries.map((entry, idx) => (
              <tr key={idx} className="border-b">
                <td className="px-3 py-2">{entry.account}</td>
                <td className="px-3 py-2">{entry.contact}</td>
                <td className="px-3 py-2 text-right">{entry.debit}</td>
                <td className="px-3 py-2 text-right">{entry.credit}</td>
              </tr>
            ))}
            <tr className="border-t font-medium">
              <td colSpan={2} className="px-3 py-2 text-right">
                Sub Total
              </td>
              <td className="px-3 py-2 text-right">{selectedJournal.amount}</td>
              <td className="px-3 py-2 text-right">{selectedJournal.amount}</td>
            </tr>
            <tr className="font-semibold bg-gray-100">
              <td colSpan={2} className="px-3 py-3 text-right">
                Total
              </td>
              <td className="px-3 py-3 text-right">{selectedJournal.amount}</td>
              <td className="px-3 py-3 text-right">{selectedJournal.amount}</td>
            </tr>
          </tbody>
        </table>
      </div>
    )}

    {/* Back Button */}
    <div className="mt-6">
      <button
        className="border px-4 py-2 rounded bg-gray-50 hover:bg-gray-100"
        onClick={() => setSelectedJournal(null)}
      >
        ← Back to List
      </button>
    </div>
  </div>
)}


      </div>
    </div>
  );
}
