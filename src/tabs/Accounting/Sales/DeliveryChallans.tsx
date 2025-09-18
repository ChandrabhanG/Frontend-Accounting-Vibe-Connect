import React, { useState, useEffect } from "react";
import { FiEdit, FiEye, FiSettings, FiPlus, FiUpload, FiChevronRight, FiInfo } from "react-icons/fi";
import TableHead from "../../../components/TopHead";
import TopSearch from "../../../components/TopSearch";
import IconButton from "../../../components/IconButton";
import NoDataFound from "../../../components/NoDataFound";
import Pagination from "../../../components/Pagination";

interface DeliveryChallanItem {
  id: number;
  name: string;
  deliveryChallanNo: string;
  type: string;
  date: string;
  reference: string;
}

interface ItemRow {
  id: number;
  itemDetails: string;
  quantity: number;
  rate: number;
  discount: number;
  amount: number;
}

interface DeliveryChallanFormData {
  customerName: string;
  deliveryChallan: string;
  deliveryChallanDate: string;
  reference: string;
  challanType: string;
  customerNotes: string;
  termsConditions: string;
  items: ItemRow[];
  adjustment: string;
  documents: File[];
}

interface DeliveryChallansProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

const DeliveryChallans: React.FC<DeliveryChallansProps> = ({ }) => {
  const [searchTerms, setSearchTerms] = useState({
    name: "",
    deliveryChallanNo: "",
    type: "",
    date: "",
    reference: ""
  });
  const [data, setData] = useState<DeliveryChallanItem[]>([]);
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [autoGenerate, setAutoGenerate] = useState(true);
  const [prefix, setPrefix] = useState("DC");
  const [nextNumber, setNextNumber] = useState("001");
  
  const [formData, setFormData] = useState<DeliveryChallanFormData>({
    customerName: "",
    deliveryChallan: "",
    deliveryChallanDate: "",
    reference: "",
    challanType: "",
    customerNotes: "",
    termsConditions: "",
    items: [{ id: 1, itemDetails: "", quantity: 0, rate: 0, discount: 0, amount: 0 }],
    adjustment: "",
    documents: []
  });

  const [errors, setErrors] = useState<{
    customerName?: string;
    deliveryChallan?: string;
    deliveryChallanDate?: string;
    reference?: string;
    challanType?: string;
  }>({});
  
  const [taxType, setTaxType] = useState<"TDS" | "TCS">("TDS");
  const [selectedTax, setSelectedTax] = useState("");

  const itemsPerPage = 5;

  useEffect(() => {
    setData([
      {
        id: 1,
        name: "Delivery Challan for Office Supplies",
        deliveryChallanNo: "DC-001",
        type: "Return",
        date: "2024-01-15",
        reference: "REF-001"
      },
      {
        id: 2,
        name: "Delivery Challan for Software License",
        deliveryChallanNo: "DC-002",
        type: "Job Work",
        date: "2024-01-20",
        reference: "REF-002"
      },
      {
        id: 3,
        name: "Delivery Challan for Marketing Campaign",
        deliveryChallanNo: "DC-003",
        type: "Sale",
        date: "2024-01-25",
        reference: "REF-003"
      }
    ]);
  }, []);

  const validateForm = () => {
    let isValid = true;
    const newErrors: {
      customerName?: string;
      deliveryChallan?: string;
      deliveryChallanDate?: string;
      reference?: string;
      challanType?: string;
    } = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Customer Name is required.";
      isValid = false;
    }

    if (!formData.deliveryChallan.trim()) {
      newErrors.deliveryChallan = "Delivery Challan is required.";
      isValid = false;
    }

    if (!formData.deliveryChallanDate) {
      newErrors.deliveryChallanDate = "Delivery Challan Date is required.";
      isValid = false;
    }

    if (!formData.reference.trim()) {
      newErrors.reference = "Reference is required.";
      isValid = false;
    }

    if (!formData.challanType.trim()) {
      newErrors.challanType = "Challan Type is required.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleAddClick = () => {
    setFormData({
      customerName: "",
      deliveryChallan: autoGenerate ? `${prefix}-${nextNumber}` : "",
      deliveryChallanDate: new Date().toISOString().split('T')[0],
      reference: "",
      challanType: "",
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

  const handleEdit = (item: DeliveryChallanItem) => {
    setFormData({
      customerName: "Customer A", // Mock data
      deliveryChallan: item.deliveryChallanNo,
      deliveryChallanDate: item.date,
      reference: item.reference,
      challanType: item.type,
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

  const handleView = (item: DeliveryChallanItem) => {
    setFormData({
      customerName: "Customer A",
      deliveryChallan: item.deliveryChallanNo,
      deliveryChallanDate: item.date,
      reference: item.reference,
      challanType: item.type,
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
      name: `Delivery Challan for ${formData.customerName}`,
      deliveryChallanNo: formData.deliveryChallan,
      type: formData.challanType,
      date: formData.deliveryChallanDate,
      reference: formData.reference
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
      item.name.toLowerCase().includes(searchTerms.name.toLowerCase()) &&
      item.deliveryChallanNo.toLowerCase().includes(searchTerms.deliveryChallanNo.toLowerCase()) &&
      item.type.toLowerCase().includes(searchTerms.type.toLowerCase()) &&
      item.date.toLowerCase().includes(searchTerms.date.toLowerCase()) &&
      item.reference.toLowerCase().includes(searchTerms.reference.toLowerCase())
    );
  });

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
    { label: "Actions", align: "center" },
    { label: "Name" },
    { label: "Delivery Challans No" },
    { label: "Type" },
    { label: "Date" },
    { label: "Reference" }
  ];

  if (showForm) {
    return (
      <div className="px-4 bg-white">
        <h2 className="text-xl font-semibold mb-6">{viewMode ? "View Delivery Challan" : editId ? "Edit Delivery Challan" : "New Delivery Challan"}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6 text-[#5E5E5E]">
          {/* Customer Name and Delivery Challan */}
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
              <label className="w-32 text-sm font-medium">Delivery Challan</label>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={formData.deliveryChallan}
                  onChange={(e) => setFormData(prev => ({ ...prev, deliveryChallan: e.target.value }))}
                  className={`w-[44%] p-2 border rounded pr-10 ${errors.deliveryChallan ? 'border-red-500' : 'border-gray-300'}`}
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
                {errors.deliveryChallan && <p className="text-red-500 text-xs mt-1">{errors.deliveryChallan}</p>}
              </div>
            </div>
          </div>

          {/* Delivery Challan Date and Reference */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Delivery Challan Date</label>
              <div className="flex-1">
                <input
                  type="date"
                  value={formData.deliveryChallanDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, deliveryChallanDate: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.deliveryChallanDate ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                />
                {errors.deliveryChallanDate && <p className="text-red-500 text-xs mt-1">{errors.deliveryChallanDate}</p>}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Reference</label>
              <div className="flex-1">
                <input
                  type="text"
                  value={formData.reference}
                  onChange={(e) => setFormData(prev => ({ ...prev, reference: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.reference ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                />
                {errors.reference && <p className="text-red-500 text-xs mt-1">{errors.reference}</p>}
              </div>
            </div>
          </div>

          {/* Challan Type */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-4">
              <label className="w-32 text-sm font-medium">Challan Type</label>
              <div className="flex-1">
                <select
                  value={formData.challanType}
                  onChange={(e) => setFormData(prev => ({ ...prev, challanType: e.target.value }))}
                  className={`w-full p-2 border rounded ${errors.challanType ? 'border-red-500' : 'border-gray-300'}`}
                  disabled={viewMode}
                >
                  <option value="">Select Challan Type</option>
                  <option value="Sale">Sale</option>
                  <option value="Return">Return</option>
                  <option value="Job Work">Job Work</option>
                  <option value="Sample">Sample</option>
                </select>
                {errors.challanType && <p className="text-red-500 text-xs mt-1">{errors.challanType}</p>}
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
                <h3 className="text-lg font-semibold">Configure Delivery Challan Number Preferences</h3>
              </div>
              
              <div className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-[#D9D9D9] p-3 rounded-4xl">

                  <FiSettings className="text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">
                      Configure multiple transaction number series to auto generate transaction numbers with unique prefixes according to your business needs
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
                    Your delivery challan numbers are set on auto-generate mode to save your time.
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
                        <span>Continue auto-generating delivery challan numbers</span>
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
                    <span>Enter delivery challan numbers manually</span>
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
                    value={searchTerms.name}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Search Name"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.deliveryChallanNo}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, deliveryChallanNo: e.target.value }))}
                    placeholder="Search Delivery Challans No"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.type}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, type: e.target.value }))}
                    placeholder="Search Type"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.date}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, date: e.target.value }))}
                    placeholder="Search Date"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.reference}
                    onChange={(e) => setSearchTerms(prev => ({ ...prev, reference: e.target.value }))}
                    placeholder="Search Reference"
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
                  <td className="p-3 border-b border-gray-400">{item.name}</td>
                  <td className="p-3 border-b border-gray-400">{item.deliveryChallanNo}</td>
                  <td className="p-3 border-b border-gray-400">{item.type}</td>
                  <td className="p-3 border-b border-gray-400">{item.date}</td>
                  <td className="p-3 border-b border-gray-400">{item.reference}</td>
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

export default DeliveryChallans;