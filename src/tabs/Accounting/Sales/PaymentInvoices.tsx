import React, { useState, useEffect } from "react";
import { FiEdit, FiEye, FiSettings, FiPlus, FiUpload, FiChevronRight, FiInfo } from "react-icons/fi";
import TableHead from "../../../components/TopHead";
import TopSearch from "../../../components/TopSearch";
import IconButton from "../../../components/IconButton";
import NoDataFound from "../../../components/NoDataFound";
import Pagination from "../../../components/Pagination";

interface InvoiceItem {
  id: number;
  invoice: string;
  orderNumber: string;
  customerName: string;
  status: string;
  amount: number;
  balanceDue: number;
}

interface ItemRow {
  id: number;
  itemDetails: string;
  quantity: number;
  rate: number;
  discount: number;
  amount: number;
}

interface PaymentInvoiceFormData {
  customerName: string;
  profileName: string;
  orderNumber: string;
  terms: string;
  repeatEvery: string;
  salesperson: string;
  subject: string;
  paymentTerms: string;
  customerNotes: string;
  termsConditions: string;
  items: ItemRow[];
  adjustment: string;
  documents: File[];
}

interface PaymentInvoicesProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

const PaymentInvoices: React.FC<PaymentInvoicesProps> = ({  }) => {
  const [searchTerms, setSearchTerms] = useState({
    invoice: "",
    orderNumber: "",
    customerName: "",
    status: "",
    amount: "",
    balanceDue: ""
  });
  const [data, setData] = useState<InvoiceItem[]>([]);
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [autoGenerate, setAutoGenerate] = useState(true);
  const [prefix, setPrefix] = useState("PI");
  const [nextNumber, setNextNumber] = useState("001");
  
  const [formData, setFormData] = useState<PaymentInvoiceFormData>({
    customerName: "",
    profileName: "",
    orderNumber: "",
    terms: "",
    repeatEvery: "",
    salesperson: "",
    subject: "",
    paymentTerms: "",
    customerNotes: "",
    termsConditions: "",
    items: [{ id: 1, itemDetails: "", quantity: 0, rate: 0, discount: 0, amount: 0 }],
    adjustment: "",
    documents: []
  });

  const [errors, setErrors] = useState<{
    customerName?: string;
    profileName?: string;
    orderNumber?: string;
    terms?: string;
    repeatEvery?: string;
    salesperson?: string;
    subject?: string;
    paymentTerms?: string;
  }>({});
  
  const [taxType, setTaxType] = useState<"TDS" | "TCS">("TDS");
  const [selectedTax, setSelectedTax] = useState("");

  const itemsPerPage = 5;

  useEffect(() => {
    setData([
      {
        id: 1,
        invoice: "PI-001",
        orderNumber: "ORD-001",
        customerName: "Customer A",
        status: "Paid",
        amount: 5000,
        balanceDue: 0
      },
      {
        id: 2,
        invoice: "PI-002",
        orderNumber: "ORD-002",
        customerName: "Customer B",
        status: "Pending",
        amount: 7500,
        balanceDue: 2500
      },
      {
        id: 3,
        invoice: "PI-003",
        orderNumber: "ORD-003",
        customerName: "Customer C",
        status: "Overdue",
        amount: 10000,
        balanceDue: 10000
      }
    ]);
  }, []);

  const validateForm = () => {
    let isValid = true;
    const newErrors: {
      customerName?: string;
      profileName?: string;
      orderNumber?: string;
      terms?: string;
      repeatEvery?: string;
      salesperson?: string;
      subject?: string;
      paymentTerms?: string;
    } = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Customer Name is required.";
      isValid = false;
    }

    if (!formData.profileName.trim()) {
      newErrors.profileName = "Profile Name is required.";
      isValid = false;
    }

    if (!formData.orderNumber.trim()) {
      newErrors.orderNumber = "Order Number is required.";
      isValid = false;
    }

    if (!formData.terms.trim()) {
      newErrors.terms = "Terms is required.";
      isValid = false;
    }

    if (!formData.repeatEvery.trim()) {
      newErrors.repeatEvery = "Repeat Every is required.";
      isValid = false;
    }

    if (!formData.salesperson.trim()) {
      newErrors.salesperson = "Salesperson is required.";
      isValid = false;
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
      isValid = false;
    }

    if (!formData.paymentTerms.trim()) {
      newErrors.paymentTerms = "Payment Terms is required.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleAddClick = () => {
    setFormData({
      customerName: "",
      profileName: autoGenerate ? `${prefix}-${nextNumber}` : "",
      orderNumber: "",
      terms: "",
      repeatEvery: "",
      salesperson: "",
      subject: "",
      paymentTerms: "",
      customerNotes: "",
      termsConditions: "",
      items: [{ id: 1, itemDetails: "", quantity: 0, rate: 0, discount: 0, amount: 0 }],
      adjustment: "",
      documents: []
    });
    setErrors({});
    setEditId(null);
    setViewMode(false);
    setShowForm(true);
  };

  const handleEdit = (item: InvoiceItem) => {
    setFormData({
      customerName: item.customerName,
      profileName: item.invoice,
      orderNumber: item.orderNumber,
      terms: "Start On", // Mock data
      repeatEvery: "Monthly", // Mock data
      salesperson: "Sales Rep 1", // Mock data
      subject: "General Invoice", // Mock data
      paymentTerms: "Net 30", // Mock data
      customerNotes: "Sample notes",
      termsConditions: "Sample terms",
      items: [{ id: 1, itemDetails: "Sample Item", quantity: 1, rate: 1000, discount: 0, amount: 1000 }],
      adjustment: "100",
      documents: []
    });
    setEditId(item.id);
    setViewMode(false);
    setShowForm(true);
  };

  const handleView = (item: InvoiceItem) => {
    setFormData({
      customerName: item.customerName,
      profileName: item.invoice,
      orderNumber: item.orderNumber,
      terms: "Start On",
      repeatEvery: "Monthly",
      salesperson: "Sales Rep 1",
      subject: "General Invoice",
      paymentTerms: "Net 30",
      customerNotes: "Sample notes",
      termsConditions: "Sample terms",
      items: [{ id: 1, itemDetails: "Sample Item", quantity: 1, rate: 1000, discount: 0, amount: 1000 }],
      adjustment: "100",
      documents: []
    });
    setEditId(item.id);
    setViewMode(true);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditId(null);
    setViewMode(false);
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (viewMode) return;

    if (!validateForm()) return;

    const payload = {
      invoice: formData.profileName,
      orderNumber: formData.orderNumber,
      customerName: formData.customerName,
      status: "Pending",
      amount: calculateTotal(),
      balanceDue: calculateTotal() * 0.5 // Mock balance due calculation
    };

    if (editId !== null) {
      setData((prev) =>
        prev.map((item) => (item.id === editId ? { ...item, ...payload } : item))
      );
    } else {
      setData((prev) => [...prev, { id: Date.now(), ...payload }]);
    }

    handleCancel();
  };

  const handleAddRow = () => {
    const newRow: ItemRow = {
      id: Date.now(),
      itemDetails: "",
      quantity: 0,
      rate: 0,
      discount: 0,
      amount: 0
    };
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newRow]
    }));
  };

  const handleItemChange = (id: number, field: keyof ItemRow, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          if (field === 'quantity' || field === 'rate' || field === 'discount') {
            updatedItem.amount = (updatedItem.quantity * updatedItem.rate) - updatedItem.discount;
          }
          return updatedItem;
        }
        return item;
      })
    }));
  };

  const calculateSubTotal = () => {
    return formData.items.reduce((sum, item) => sum + item.amount, 0);
  };

  const calculateTotal = () => {
    const subTotal = calculateSubTotal();
    const adjustment = parseFloat(formData.adjustment) || 0;
    const taxAmount = 180; // Mock tax calculation
    return subTotal + adjustment + taxAmount;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setFormData(prev => ({
        ...prev,
        documents: [...prev.documents, ...Array.from(files)]
      }));
    }
  };

  const filteredData = data.filter((item) => {
    return (
      item.invoice.toLowerCase().includes(searchTerms.invoice.toLowerCase()) &&
      item.orderNumber.toLowerCase().includes(searchTerms.orderNumber.toLowerCase()) &&
      item.customerName.toLowerCase().includes(searchTerms.customerName.toLowerCase()) &&
      item.status.toLowerCase().includes(searchTerms.status.toLowerCase()) &&
      item.amount.toString().includes(searchTerms.amount) &&
      item.balanceDue.toString().includes(searchTerms.balanceDue)
    );
  });

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
    { label: "Actions", align: "center" },
    { label: "Invoice" },
    { label: "Order Number" },
    { label: "Customer Name" },
    { label: "Status" },
    { label: "Amount" },
    { label: "Balance Due" }
  ];

  if (showForm) {
    return (
      <div className="px-4 bg-white">
        <h2 className="text-xl font-semibold mb-6">{viewMode ? "View Payment Invoice" : editId ? "Edit Payment Invoice" : "New Payment Invoice"}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6 text-[#5E5E5E]">
          {/* Customer Name and Profile Name */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Customer Name</label>
              <div className="flex-1">
                <select
                  value={formData.customerName}
                  onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.customerName ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                >
                  <option value="">Select Customer</option>
                  <option value="Customer A">Customer A</option>
                  <option value="Customer B">Customer B</option>
                  <option value="Customer C">Customer C</option>
                </select>
                {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Profile Name</label>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={formData.profileName}
                  onChange={(e) => setFormData(prev => ({ ...prev, profileName: e.target.value }))}
                  className={`w-[44%] p-2 border rounded pr-10 ${errors.profileName ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                />
                {!viewMode && (
                  <button
                    type="button"
                    onClick={() => setShowSettingsModal(true)}
                    className="absolute left-57 top-3 text-gray-500 hover:text-gray-700"
                  >
                    <FiSettings />
                  </button>
                )}
                {errors.profileName && <p className="text-red-500 text-xs mt-1">{errors.profileName}</p>}
              </div>
            </div>
          </div>

          {/* Order Number and Terms */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Order Number</label>
              <div className="flex-1">
                <input
                  type="text"
                  value={formData.orderNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, orderNumber: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.orderNumber ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                />
                {errors.orderNumber && <p className="text-red-500 text-xs mt-1">{errors.orderNumber}</p>}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Terms</label>
              <div className="flex-1 flex gap-2">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, terms: "Start On" }))}
                  className={`px-4 py-2 rounded border ${
                    formData.terms === "Start On" 
                      ? 'bg-[#7991BB] text-white border-[#7991BB]' 
                      : 'border-gray-300 hover:bg-gray-50'
                  } ${viewMode ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={viewMode}
                >
                  Start On
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, terms: "End On" }))}
                  className={`px-4 py-2 rounded border ${
                    formData.terms === "End On" 
                      ? 'bg-[#7991BB] text-white border-[#7991BB]' 
                      : 'border-gray-300 hover:bg-gray-50'
                  } ${viewMode ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={viewMode}
                >
                  End On
                </button>
              </div>
              {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms}</p>}
            </div>
          </div>

          {/* Repeat Every and Salesperson */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Repeat Every</label>
              <div className="flex-1">
                <select
                  value={formData.repeatEvery}
                  onChange={(e) => setFormData(prev => ({ ...prev, repeatEvery: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.repeatEvery ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                >
                  <option value="">Select Repeat Frequency</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                </select>
                {errors.repeatEvery && <p className="text-red-500 text-xs mt-1">{errors.repeatEvery}</p>}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Salesperson</label>
              <div className="flex-1">
                <select
                  value={formData.salesperson}
                  onChange={(e) => setFormData(prev => ({ ...prev, salesperson: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.salesperson ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                >
                  <option value="">Select Salesperson</option>
                  <option value="Sales Rep 1">Sales Rep 1</option>
                  <option value="Sales Rep 2">Sales Rep 2</option>
                  <option value="Sales Rep 3">Sales Rep 3</option>
                  <option value="Sales Rep 4">Sales Rep 4</option>
                </select>
                {errors.salesperson && <p className="text-red-500 text-xs mt-1">{errors.salesperson}</p>}
              </div>
            </div>
          </div>

          {/* Subject and Payment Terms */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Subject</label>
              <div className="flex-1">
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                >
                  <option value="">Select Subject</option>
                  <option value="General Invoice">General Invoice</option>
                  <option value="Product Invoice">Product Invoice</option>
                  <option value="Service Invoice">Service Invoice</option>
                  <option value="Recurring Invoice">Recurring Invoice</option>
                </select>
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Payment Terms</label>
              <div className="flex-1">
                <select
                  value={formData.paymentTerms}
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentTerms: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.paymentTerms ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                >
                  <option value="">Select Payment Terms</option>
                  <option value="Net 15">Net 15</option>
                  <option value="Net 30">Net 30</option>
                  <option value="Net 60">Net 60</option>
                  <option value="Due on Receipt">Due on Receipt</option>
                </select>
                {errors.paymentTerms && <p className="text-red-500 text-xs mt-1">{errors.paymentTerms}</p>}
              </div>
            </div>
          </div>

          {/* Item Table */}
          <div className=" p-4 rounded">
            <h3 className="font-medium mb-4 bg-[#D9D9D9] py-1 px-3 rounded">Item Table</h3>
            <div className="overflow-x-auto border border-gray-300">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left p-2 text-black font-medium">Item Details</th>
                    <th className="text-left p-2 text-black font-medium">Quantity</th>
                    <th className="text-left p-2 text-black font-medium">Rate</th>
                    <th className="text-left p-2 text-black font-medium">Discount</th>
                    <th className="text-left p-2 text-black font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-300">
                      <td className="p-2">
                        <input
                          type="text"
                          value={item.itemDetails}
                          onChange={(e) => handleItemChange(item.id, 'itemDetails', e.target.value)}
                          className="w-full p-1 border border-gray-300 rounded"
                          disabled={viewMode}
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                          className="w-full p-1 border border-gray-300 rounded"
                          disabled={viewMode}
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          value={item.rate}
                          onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                          className="w-full p-1 border border-gray-300 rounded"
                          disabled={viewMode}
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="number"
                          value={item.discount}
                          onChange={(e) => handleItemChange(item.id, 'discount', parseFloat(e.target.value) || 0)}
                          className="w-full p-1 border border-gray-300 rounded"
                          disabled={viewMode}
                        />
                      </td>
                      <td className="p-2">
                        <span className="p-1">{item.amount.toFixed(2)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!viewMode && (
              <button
                type="button"
                onClick={handleAddRow}
                className="mt-4 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                <div className="w-6 h-6 bg-[#7991BB] rounded-full flex items-center justify-center">
                  <FiPlus className="text-white text-sm" />
                </div>
                Add New Row
              </button>
            )}
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-2 gap-8">
            {/* Left Side */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <label className="w-32 text-sm font-medium mt-2">Customer Notes</label>
                <textarea
                  value={formData.customerNotes}
                  onChange={(e) => setFormData(prev => ({ ...prev, customerNotes: e.target.value }))}
                  className="flex-1 p-2 border border-gray-300 rounded h-24"
                  disabled={viewMode}
                />
              </div>
              <div className="flex items-start gap-4">
                <label className="w-32 text-sm font-medium mt-2">Terms & Conditions</label>
                <textarea
                  value={formData.termsConditions}
                  onChange={(e) => setFormData(prev => ({ ...prev, termsConditions: e.target.value }))}
                  className="flex-1 p-2 border border-gray-300 rounded h-24"
                  disabled={viewMode}
                />
              </div>
            </div>

            {/* Right Side */}
            <div className="bg-[#F1F0F0] p-4 rounded text-black">
              <div className="flex justify-between mb-4">
                <span>Sub Total</span>
                <span>{calculateSubTotal().toFixed(2)}</span>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="TDS"
                      checked={taxType === "TDS"}
                      onChange={(e) => setTaxType(e.target.value as "TDS" | "TCS")}
                      disabled={viewMode}
                      className="accent-blue-600"
                    />
                    <span className="ml-1">TDS</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="TCS"
                      checked={taxType === "TCS"}
                      onChange={(e) => setTaxType(e.target.value as "TDS" | "TCS")}
                      disabled={viewMode}
                      className="accent-blue-600"
                    />
                    <span className="ml-1">TCS</span>
                  </label>
                </div>
                <select
                  value={selectedTax}
                  onChange={(e) => setSelectedTax(e.target.value)}
                  className="flex-1 p-1 border border-gray-300 rounded text-sm"
                  disabled={viewMode}
                >
                  <option value="">Select a Tax</option>
                  <option value="GST 18%">GST 18%</option>
                  <option value="GST 12%">GST 12%</option>
                </select>
                <span>180.00</span>
              </div>

              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  placeholder="Adjustment"
                  value={formData.adjustment}
                  onChange={(e) => setFormData(prev => ({ ...prev, adjustment: e.target.value }))}
                  className=" p-1 border border-gray-300 rounded"
                  disabled={viewMode}
                />
                <div className="w-20 p-1 bg-[#D9D9D9] rounded"></div>
              </div>

              <div className="flex justify-between font-semibold border-t pt-2">
                <span>Total (Rs)</span>
                <span>{calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="flex items-start gap-4">
            <label className="w-32 text-sm font-medium mt-2">Documents</label>
            <div className="flex-1">
              {!viewMode ? (
                <div>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="border-2 border-dashed border-gray-300 p-8 text-center rounded hover:border-gray-400 transition-colors">
                      <FiUpload className="mx-auto text-gray-400 text-2xl mb-2" />
                      <p className="text-gray-500">Click to upload</p>
                    </div>
                  </label>
                  <input 
                    type="file" 
                    multiple 
                    onChange={handleFileUpload}
                    className="hidden" 
                    id="file-upload"
                  />
                  {formData.documents.length > 0 && (
                    <div className="mt-2 text-sm text-gray-600">
                      {formData.documents.length} file(s) selected:
                      <ul className="ml-4">
                        {formData.documents.map((file, index) => (
                          <li key={index} className="truncate">• {file.name}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="border border-gray-300 p-4 rounded">
                  <p className="text-gray-500">
                    {formData.documents.length > 0 
                      ? `${formData.documents.length} file(s) uploaded`
                      : "No documents uploaded"
                    }
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            {!viewMode && (
              <button
                type="submit"
                className="px-6 py-2 bg-[#7991BB] text-white rounded hover:bg-blue-500 cursor-pointer"
              >
                Save
              </button>
            )}
          </div>
        </form>

        {/* Settings Modal */}
        {showSettingsModal && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 ">
            <div className="bg-white rounded-lg w-full max-w-2xl mx-4 border border-gray-300">
              <div className="bg-gray-100 px-6 py-4 rounded-t-lg">
                <h3 className="text-lg font-semibold">Configure Profile Name Preferences</h3>
              </div>
              
              <div className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-[#D9D9D9] p-3 rounded-4xl">
                    <FiSettings className="text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">
                      Configure multiple transaction number series to auto generate profile names with unique prefixes according to your business needs
                    </p>
                  </div>
                  <div className="w-px bg-gray-300 h-12 mx-4"></div>
                  <div className="flex items-center gap-2 text-blue-500 cursor-pointer mt-3">
                    <span className="text-sm">Configure</span>
                    <FiChevronRight className="mt-1" />
                  </div>
                </div>

                <hr className="mb-6" />

                <div className="space-y-4">
                  <p className="text-sm text-gray-700 mb-4">
                    Your profile names are set on auto-generate mode to save your time.
                    <br />Are you sure about changing this setting?
                  </p>

                  <label className="flex items-start gap-3">
                    <input
                      type="radio"
                      checked={autoGenerate}
                      onChange={() => setAutoGenerate(true)}
                      className="mt-1 accent-blue-600"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span>Continue auto-generating profile names</span>
                        <FiInfo className="text-gray-400" />
                      </div>
                      {autoGenerate && (
                        <div className="grid grid-cols-2 gap-4 mt-4">
                          <div>
                            <label className="block text-sm font-medium mb-1 text-[#5E5E5E]">Prefix</label>
                            <input
                              type="text"
                              value={prefix}
                              onChange={(e) => setPrefix(e.target.value)}
                              className="w-full p-2 border border-gray-300 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1 text-[#5E5E5E]">Next Number</label>
                            <input
                              type="text"
                              value={nextNumber}
                              onChange={(e) => setNextNumber(e.target.value)}
                              className="w-full p-2 border border-gray-300 rounded"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </label>

                  <label className="flex items-center gap-3">
                    <input
                      type="radio"
                      checked={!autoGenerate}
                      onChange={() => setAutoGenerate(false)}
                      className="accent-blue-600"
                    />
                    <span>Enter profile names manually</span>
                  </label>
                </div>

                <hr className="my-6" />

                <div className="flex justify-start gap-4">
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-4 bg-white">
      <div className="flex justify-between items-center">
        <TopSearch
          onSearch={() => setShowFilterRow((prev) => !prev)}
          onButtonClick={handleAddClick}
          buttons={["Add"]}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(filteredData.length / itemsPerPage)}
          totalItems={filteredData.length}
          onPageChange={setCurrentPage}
        />
      </div>

      <div className="overflow-x-auto mt-4">
        <table className="min-w-full table-auto">
          <TableHead columns={columns} />
          <tbody>
            {showFilterRow && (
              <tr>
                <td className="p-2 border-b border-gray-400 text-center" />
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.invoice}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, invoice: e.target.value }))}
                    placeholder="Search Invoice"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.orderNumber}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, orderNumber: e.target.value }))}
                    placeholder="Search Order Number"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.customerName}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, customerName: e.target.value }))}
                    placeholder="Search Customer Name"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.status}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, status: e.target.value }))}
                    placeholder="Search Status"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.amount}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, amount: e.target.value }))}
                    placeholder="Search Amount"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.balanceDue}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, balanceDue: e.target.value }))}
                    placeholder="Search Balance Due"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
              </tr>
            )}

            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-3 border-b border-gray-400 text-center space-x-3">
                    <IconButton
                      tooltip="Edit"
                      className="hover:text-green-600"
                      onClick={() => handleEdit(item)}
                    >
                      <FiEdit />
                    </IconButton>
                    <IconButton
                      tooltip="View"
                      className="hover:text-blue-600"
                      onClick={() => handleView(item)}
                    >
                      <FiEye />
                    </IconButton>
                  </td>
                  <td className="p-3 border-b border-gray-400">{item.invoice}</td>
                  <td className="p-3 border-b border-gray-400">{item.orderNumber}</td>
                  <td className="p-3 border-b border-gray-400">{item.customerName}</td>
                  <td className="p-3 border-b border-gray-400">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      item.status === 'Paid' ? 'bg-green-100 text-green-800' :
                      item.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 border-b border-gray-400">{item.amount.toFixed(2)}</td>
                  <td className="p-3 border-b border-gray-400">{item.balanceDue.toFixed(2)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="text-center py-4 text-gray-500">
                  <NoDataFound />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentInvoices;