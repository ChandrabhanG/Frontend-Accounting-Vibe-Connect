import React, { useState,useEffect  } from "react";




import { FiMinus } from "react-icons/fi";


import {
  FiSearch,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiEdit2,
} from "react-icons/fi";

interface BudgetFormData {
  name: string;
  fiscalYear: string;
  budgetPeriod: string;
  selectedIncomeAccounts: string[];
  selectedExpenseAccounts: string[];
  includeAssetSection: boolean;
  assetAccounts: string;
  liabilityAccounts: string;
  equityAccounts: string;
}

const groupedAccounts = {
  Income: [
    "Discount",
    "General Income",
    "Interest Income",
    "Late Fee Income",
    "Other Charges",
    "Sales",
    "Shipping Charge",
  ],
  Expense: [
    "Job Costing",
    "Labor",
    "Stationeries",
    "Advertisement & Marketing",
    "Automobile Expenses",
    "Bad Debt",
    "Bank Fees",
    "Other Expenses",
  ],
};

export default function BudgetFormPage() {
  const months = ["APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT"];
  const [showForm, setShowForm] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

const [showIncomeModal, setShowIncomeModal] = useState(false);
const [showExpenseModal, setShowExpenseModal] = useState(false);

const [showAutofillModal, setShowAutofillModal] = useState(false);
// Autofill states
const [autofillType, setAutofillType] = useState("");
const [autofillAmount, setAutofillAmount] = useState<number>(0);
const [autofillPreview, setAutofillPreview] = useState<number[]>(Array(months.length).fill(0));



useEffect(() => {
    if (!autofillType) {
      setAutofillPreview(Array(months.length).fill(0));
      return;
    }

    if (autofillType === "fixed") {
      setAutofillPreview(Array(months.length).fill(autofillAmount));
    }

    if (autofillType === "adjustmentAmount") {
      setAutofillPreview((prev) => prev.map((v) => v + autofillAmount));
    }

    if (autofillType === "adjustmentPercentage") {
      setAutofillPreview((prev) =>
        prev.map((v) => Math.round(v + (v * autofillAmount) / 100))
      );
    }
  }, [autofillType, autofillAmount]);

  const [formData, setFormData] = useState<BudgetFormData>({
    name: "",
    fiscalYear: "",
    budgetPeriod: "",
    selectedIncomeAccounts: [],
    selectedExpenseAccounts: [],
    includeAssetSection: false,
    assetAccounts: "",
    liabilityAccounts: "",
    equityAccounts: "",
  });

  

  const [budgets, setBudgets] = useState<BudgetFormData[]>([
    {
      name: "Society Budget 2025",
      fiscalYear: "2025",
      budgetPeriod: "monthly",
      selectedIncomeAccounts: ["Sales"],
      selectedExpenseAccounts: ["Repair & Maintenance"],
      includeAssetSection: false,
      assetAccounts: "",
      liabilityAccounts: "",
      equityAccounts: "",
    },
    {
      name: "Parking Charges",
      fiscalYear: "2025",
      budgetPeriod: "quarterly",
      selectedIncomeAccounts: ["Other Charges"],
      selectedExpenseAccounts: ["Security Expenses"],
      includeAssetSection: false,
      assetAccounts: "",
      liabilityAccounts: "",
      equityAccounts: "",
    },
  ]);

  // Editing state
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState(false);
  const [formStep, setFormStep] = useState<1 | 2>(1);


  // Add state for monthly values
const [incomeValues, setIncomeValues] = useState<number[]>(Array(7).fill(0));


  

  // Search inputs
  const [searchTerms, setSearchTerms] = useState({
    name: "",
    fiscalYear: "",
    budgetPeriod: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearchTerms((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      fiscalYear: "",
      budgetPeriod: "",
      selectedIncomeAccounts: [],
      selectedExpenseAccounts: [],
      includeAssetSection: false,
      assetAccounts: "",
      liabilityAccounts: "",
      equityAccounts: "",
    });
    setEditIndex(null);
    setViewMode(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editIndex !== null) {
      // Update existing
      setBudgets((prev) =>
        prev.map((b, i) => (i === editIndex ? formData : b))
      );
    } else {
      // Add new
      setBudgets((prev) => [...prev, formData]);
    }
    resetForm();
    setShowForm(false);
    setFormStep(1);
  };

  const handleEdit = (index: number) => {
    setFormData(budgets[index]);
    setEditIndex(index);
    setViewMode(false); // edit mode
    setShowForm(true);
  };

  const handleView = (index: number) => {
    setFormData(budgets[index]);
    setViewMode(true); // view mode
    setShowForm(true);
  };

  // Filter budgets (case-insensitive)
  const filteredBudgets = budgets.filter((budget) => {
    return (
      budget.name.toLowerCase().includes(searchTerms.name.toLowerCase()) &&
      budget.fiscalYear
        .toLowerCase()
        .includes(searchTerms.fiscalYear.toLowerCase()) &&
      budget.budgetPeriod
        .toLowerCase()
        .includes(searchTerms.budgetPeriod.toLowerCase())
    );
  });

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
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            Add
          </button>
        </div>

        {!showForm && (
          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <span>
              {filteredBudgets.length > 0
                ? `1-${filteredBudgets.length} of ${filteredBudgets.length}`
                : `0-0 of 0`}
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

      {/* Table */}
      {!showForm && (
        <div className="overflow-auto">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Action</th>
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Fiscal Year</th>
                <th className="px-3 py-2 text-left">Budget Period</th>
              </tr>

              {showSearch && (
                <tr className="bg-white border-b">
                  <td></td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="name"
                      placeholder="Search Name"
                      value={searchTerms.name}
                      onChange={handleSearchChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="fiscalYear"
                      placeholder="Search Fiscal Year"
                      value={searchTerms.fiscalYear}
                      onChange={handleSearchChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      name="budgetPeriod"
                      placeholder="Search Period"
                      value={searchTerms.budgetPeriod}
                      onChange={handleSearchChange}
                      className="w-full border px-2 py-1 rounded text-sm"
                    />
                  </td>
                </tr>
              )}
            </thead>

            <tbody>
              {filteredBudgets.length > 0 ? (
                filteredBudgets.map((budget, i) => (
                  <tr key={i} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-2 flex gap-3 items-center">
                      <FiEdit2
                        className="text-blue-600 cursor-pointer"
                        title="Edit"
                        onClick={() => handleEdit(i)}
                      />
                      <FiEye
                        className="text-gray-600 cursor-pointer"
                        title="View"
                        onClick={() => handleView(i)}
                      />
                    </td>
                    <td className="px-4 py-2 text-gray-700">{budget.name}</td>
                    <td className="px-4 py-2 text-gray-700">
                      {budget.fiscalYear}
                    </td>
                    <td className="px-4 py-2 text-gray-700">
                      {budget.budgetPeriod}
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

      {/* Form */}
      {showForm && formStep === 1 && (
        <div className="flex justify-center items-center">
          <form
            onSubmit={handleSubmit}
            className="border items-center rounded-md bg-white shadow-md p-6 w-[600px]"
          >
            <h2 className="text-lg font-semibold mb-4 bg-gray-200 text-center">
              {viewMode
                ? "View Budget"
                : editIndex !== null
                ? "Edit Budget"
                : "New Budget"}
            </h2>

            {/* Name */}
            <div className="flex items-center mb-3">
              <label className="w-40">Name:</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="flex-1 border px-2 py-1 rounded"
                required
                disabled={viewMode}
              />
            </div>

            {/* Fiscal Year */}
            <div className="flex items-center mb-3">
              <label className="w-40 text-sm font-medium">Fiscal Year:</label>
              <select
                name="fiscalYear"
                value={formData.fiscalYear}
                onChange={handleChange}
                className="flex-1 border px-3 py-2 rounded-md"
                required
                disabled={viewMode}
              >
                <option value="">Select</option>
                <option value="2025">2025</option>
                <option value="2026">2026</option>
              </select>
            </div>

            {/* Budget Period */}
            <div className="flex items-center mb-3">
              <label className="w-40">Budget Period:</label>
              <select
                name="budgetPeriod"
                value={formData.budgetPeriod}
                onChange={handleChange}
                className="flex-1 border px-2 py-1 rounded"
                required
                disabled={viewMode}
              >
                <option value="">Select</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
              </select>
            </div>

            {/* Income and Expense */}
            <h3 className="text-md font-semibold mt-4 mb-2">
              Income And Expense Accounts
            </h3>

            {/* Income Accounts */}
<div className="flex items-center mb-3">
  <label className="w-40">Income Accounts:</label>
  <input
    type="text"
    name="incomeAccounts"
    value={formData.selectedIncomeAccounts.join(", ")}
    readOnly
    className="flex-1 border px-2 py-1 rounded bg-gray-50"
    disabled={viewMode}
  />
  {!viewMode && (
    <button
      type="button"
      className="ml-2 px-3 py-1 bg-blue-500 text-white rounded"
      onClick={() => setShowIncomeModal(true)}
    >
      Configure
    </button>
  )}
</div>

{/* Expense Accounts */}
<div className="flex items-center mb-3">
  <label className="w-40">Expense Accounts:</label>
  <input
    type="text"
    name="expenseAccounts"
    value={formData.selectedExpenseAccounts.join(", ")}
    readOnly
    className="flex-1 border px-2 py-1 rounded bg-gray-50"
    disabled={viewMode}
  />
  {!viewMode && (
    <button
      type="button"
      className="ml-2 px-3 py-1 bg-blue-500 text-white rounded"
      onClick={() => setShowExpenseModal(true)}
    >
      Configure
    </button>
  )}
</div>

{/* Income Modal */}
{showIncomeModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-40">
    <div className="bg-white p-6 rounded-md w-[400px] shadow-lg">
      <h3 className="text-lg font-semibold mb-3">Select Income Accounts</h3>
      <div className="space-y-2 max-h-60 overflow-y-auto border p-2">
        {groupedAccounts.Income.map((acc) => (
          <label key={acc} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.selectedIncomeAccounts.includes(acc)}
              onChange={() => {
                setFormData((prev) => {
                  const selected = prev.selectedIncomeAccounts.includes(acc)
                    ? prev.selectedIncomeAccounts.filter((a) => a !== acc)
                    : [...prev.selectedIncomeAccounts, acc];
                  return { ...prev, selectedIncomeAccounts: selected };
                });
              }}
            />
            {acc}
          </label>
        ))}
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <button
          className="px-3 py-1 bg-gray-300 rounded"
          onClick={() => setShowIncomeModal(false)}
        >
          Cancel
        </button>
        <button
          className="px-3 py-1 bg-blue-600 text-white rounded"
          onClick={() => setShowIncomeModal(false)}
        >
          Update
        </button>
      </div>
    </div>
  </div>
)}

{/* Expense Modal */}
{showExpenseModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-40">
    <div className="bg-white p-6 rounded-md w-[400px] shadow-lg">
      <h3 className="text-lg font-semibold mb-3">Select Expense Accounts</h3>
      <div className="space-y-2 max-h-60 overflow-y-auto border p-2">
        {groupedAccounts.Expense.map((acc) => (
          <label key={acc} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={formData.selectedExpenseAccounts.includes(acc)}
              onChange={() => {
                setFormData((prev) => {
                  const selected = prev.selectedExpenseAccounts.includes(acc)
                    ? prev.selectedExpenseAccounts.filter((a) => a !== acc)
                    : [...prev.selectedExpenseAccounts, acc];
                  return { ...prev, selectedExpenseAccounts: selected };
                });
              }}
            />
            {acc}
          </label>
        ))}
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <button
          className="px-3 py-1 bg-gray-300 rounded"
          onClick={() => setShowExpenseModal(false)}
        >
          Cancel
        </button>
        <button
          className="px-3 py-1 bg-blue-600 text-white rounded"
          onClick={() => setShowExpenseModal(false)}
        >
          Update
        </button>
      </div>
    </div>
  </div>
)}



            {/* Include Assets */}
            <div className="flex items-center mb-3 gap-2">
              <input
                type="checkbox"
                name="includeAssetSection"
                checked={formData.includeAssetSection}
                onChange={handleChange}
                disabled={viewMode}
              />
              <label className="text-sm">
                Include Asset, Liability, and Equity Account in Budget
              </label>
            </div>

            {formData.includeAssetSection && (
              <>
                <h4 className="font-semibold mt-3 mb-2">
                  Asset, Liability, and Equity Account
                </h4>

                <div className="flex items-center mb-3">
                  <label className="w-40">Asset Accounts:</label>
                  <input
                    name="assetAccounts"
                    value={formData.assetAccounts}
                    onChange={handleChange}
                    className="flex-1 border px-2 py-1 rounded"
                    disabled={viewMode}
                  />
                </div>

                <div className="flex items-center mb-3">
                  <label className="w-40">Liability Accounts:</label>
                  <input
                    name="liabilityAccounts"
                    value={formData.liabilityAccounts}
                    onChange={handleChange}
                    className="flex-1 border px-2 py-1 rounded"
                    disabled={viewMode}
                  />
                </div>

                <div className="flex items-center mb-3">
                  <label className="w-40">Equity Accounts:</label>
                  <input
                    name="equityAccounts"
                    value={formData.equityAccounts}
                    onChange={handleChange}
                    className="flex-1 border px-2 py-1 rounded"
                    disabled={viewMode}
                  />
                </div>
              </>
            )}

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-4">
              {viewMode ? (
                <button
                  type="button"
                  className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400"
                  onClick={() => {
                    setShowForm(false);
                    setViewMode(false);
                  }}
                >
                  Close
                </button>
              ) : (
                <>
                {editIndex !== null ? (
  <button
    type="submit"
    className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
  >
    Update
  </button>
) : (
  <button
    type="button"
    onClick={() => setFormStep(2)}
    className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
  >
    Continue
  </button>
)}

                  {/* <button
                    type="submit"
                    className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {editIndex !== null ? "Update" : "Continue"}
                  </button> */}
                  <button
                    type="button"
                    className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400"
                    onClick={() => {
                      resetForm();
                      setShowForm(false);
                    }}
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      )}



 {formStep === 2 && (
  <div className="mt-6 border rounded-md shadow-sm bg-white p-6">
    {/* Header */}
       {/* Content Area */}
        <main className="flex-1 p-6 bg-white overflow-auto">
          {/* Tabs */}
          <div className="border-b mb-4 flex space-x-6 text-sm">
            <button className="text-blue-600 border-b-2 border-blue-600 pb-2">
              Income and Expense Accounts
            </button>
            <button className="text-gray-600 hover:text-blue-600">
              Asset, Liability and Equity Accounts
            </button>
          </div>

    {/* Table */}
    <div className="overflow-x-auto">
      <table className="w-full text-sm border">
        <thead className="bg-gray-50">
          <tr>
             <td className="border border-gray-300 text-center py-2">
              ACCCOUNT
              <button className="ml-8 px-8 py-1 bg-gray-100  border-gray-300 rounded">
                Add Or Remove Accounts
              </button>
            </td>
            
            {["APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT"].map((month) => (
              <th key={month} className="border px-3 py-2 text-center">
                {month} 2025
              </th>
            ))}
            {/* <th className="border px-3 py-2 text-center">Autofill</th> */}
          </tr>
        </thead>


       {/* Table Body */}
        <tbody className="min-w-full border text-gray-800">
          {/* Income */}
          <tr>
            <td className="border border-gray-300 text-center py-2">
              Other Charges
             <button
  type="button"
  className="ml-8 text-xs px-8 py-1 bg-gray-100 border border-gray-300 rounded"
  onClick={() => setShowAutofillModal(true)}
>
  Autofill
</button>

            </td>
            {incomeValues.map((val, i) => (
  <td key={i} className="text-center py-2">{val}</td>
))}

          </tr>

          <tr className="border border-gray-300 text-center py-2">
            <td className="pl-6 py-2">Total for Income</td>
          {incomeValues.map((val, i) => (
  <td key={i} className="text-center py-2">{val}</td>
))}

          </tr>

          <tr className="border border-gray-300 text-center py-2">
            <td className="py-2">Total for Income</td>
            {incomeValues.map((val, i) => (
  <td key={i} className="text-center py-2">{val}</td>
))}

          </tr>

          {/* Expense Header */}
          <tr>
            <td className="pl-6 py-2">Expense</td>
            <td colSpan={7}></td>
          </tr>

          {/* Cost of Goods Sold */}
          <tr className="border border-gray-300 text-center py-2">
            <td className="pl-6 py-2">Cost Of Goods Sold</td>
            <td colSpan={7}></td>
          </tr>
          <tr className="border border-gray-300 text-center py-2">
            <td className="pl-6 py-2">Materials</td>
            {Array(7).fill(0).map((_, i) => (
              <td key={i} className="text-center py-2">0</td>
            ))}
          </tr>
          <tr className="border border-gray-300 text-center py-2 font-semibold">
            <td className="pl-12 py-2">Total for Cost Of Goods Sold</td>
            {Array(7).fill(0).map((_, i) => (
              <td key={i} className="text-center py-2">0</td>
            ))}
          </tr>

          {/* Expense Subsection */}
          <tr>
            <td className="pl-6 py-2">Expense</td>
            <td colSpan={7}></td>
          </tr>
          <tr className="border border-gray-300 text-center py-2">
            <td className="pl-6 py-2">Bad Debt</td>
            {Array(7).fill(0).map((_, i) => (
              <td key={i} className="text-center py-2">0</td>
            ))}
          </tr>

          <tr className="border border-gray-300 text-center py-2 bg-gray-100 font-semibold">
            <td className="pl-6 py-2">Total for Expense</td>
            {Array(7).fill(0).map((_, i) => (
              <td key={i} className="text-center py-2">0</td>
            ))}
          </tr>

          <tr className=" border border-gray-300 text-center py-2 bg-gray-100 font-semibold">
            <td className="py-2">Total for Expense</td>
            {Array(7).fill(0).map((_, i) => (
              <td key={i} className="text-center py-2">0</td>
            ))}
          </tr>

          {/* Total Profit and Loss */}
          <tr className=" border border-gray-300 text-center py-2 bg-gray-100 font-semibold">
            <td className="py-2">Total for Profit and Loss</td>
            {incomeValues.map((val, i) => (
  <td key={i} className="text-center py-2">{val}</td>
))}

          </tr>
        </tbody>





      </table>
    </div>

    {/* Footer Buttons */}
    <div className="flex justify-center gap-3 mt-6">
      <button
        type="button"
        onClick={() => setFormStep(1)}
        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
      >
        Cancel
      </button>
      <button
        type="submit"
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        Save
      </button>
    </div>
    </main>
  </div>
)}


{showAutofillModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-40 z-50">
    <div className="bg-white rounded-md shadow-lg w-[600px] p-6 relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Autofill for Other Charges</h2>
        <button
          className="text-gray-500 hover:text-black"
          onClick={() => setShowAutofillModal(false)}
        >
          ✕
        </button>
      </div>

    {/* Autofill controls */}
<div className="mb-4">
  <label className="block text-sm font-medium mb-1">
    Autofill Amount By:
  </label>
  <select
    value={autofillType}
    onChange={(e) => setAutofillType(e.target.value)}
    className="w-full border rounded px-3 py-2"
  >
    <option value="">Select Autofill Amount</option>
    <option value="fixed">Apply fixed amount for each period</option>
    <option value="adjustmentAmount">Adjustment Amount</option>
    <option value="adjustmentPercentage">Adjustment Percentage</option>
  </select>
</div>

{/* Amount input */}
<div className="mb-4">
  <label className="block text-sm font-medium mb-1">Amount :</label>
  <input
    type="number"
    value={autofillAmount}
    onChange={(e) => setAutofillAmount(Number(e.target.value))}
    className="w-full border rounded px-3 py-2"
    placeholder="Enter amount"
  />
</div>


      {/* Preview Table */}
      <div className="mb-4">
        <p className="font-medium text-sm mb-1">Preview</p>
        <table className="w-full border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1 text-left">Account</th>
              {months.map((m) => (
                <th key={m} className="border px-2 py-1">
                  {m} 2025
                </th>
              ))}
            </tr>
          </thead>
        <tbody>
  <tr>
    <td className="border px-2 py-1">Other Charges</td>
    {autofillPreview.map((val, i) => (
      <td key={i} className="border px-2 py-1 text-center">
        {val}
      </td>
    ))}
  </tr>
</tbody>

        </table>
      </div>

      {/* Action buttons */}
      <div className="flex justify-center gap-4">
 <button
  className="px-3 py-1 bg-blue-600 text-white rounded"
  onClick={() => {
    if (autofillType === "fixed") {
      // Same amount for each month
      setIncomeValues(Array(months.length).fill(autofillAmount));
    } else if (autofillType === "adjustmentAmount") {
      // Increase by adjustmentAmount every month
      setIncomeValues(
        Array(months.length)
          .fill(0)
          .map((_, i) => autofillAmount * (i + 1))
      );
    } else if (autofillType === "adjustmentPercentage") {
      // Grow by percentage on base value
      let values: number[] = [];
      let current = autofillAmount;
      for (let i = 0; i < months.length; i++) {
        values.push(Math.round(current));
        current += (current * autofillAmount) / 100;
      }
      setIncomeValues(values);
    }
    setShowAutofillModal(false); // close modal
  }}
>
  Apply
</button>


        <button
          className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300"
          onClick={() => setShowAutofillModal(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
