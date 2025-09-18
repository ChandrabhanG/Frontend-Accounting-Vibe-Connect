import React, { useState, useEffect } from "react";
import { FiEdit, FiEye, FiPlus, FiUpload } from "react-icons/fi";
import TableHead from "../../../components/TopHead";
import TopSearch from "../../../components/TopSearch";
import IconButton from "../../../components/IconButton";
import NoDataFound from "../../../components/NoDataFound";
import Pagination from "../../../components/Pagination";
import Tabs from "../../../components/Tabs";
import CustomerView from "../../../views/CustomerView";

interface ContactPerson {
  id: number;
  salutation: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
}

interface Customer {
  id: number;
  customerId: string;
  name: string;
  customerType: string;
  createdOn: string;
  createdBy: string;
  // Form fields
  primaryContactSalutation: string;
  primaryContactFirstName: string;
  primaryContactLastName: string;
  companyName: string;
  displayName: string;
  emailAddress: string;
  phone1: string;
  phone2: string;
  pan: string;
  currency: string;
  paymentTerms: string;
  portalLanguage: string;
  documents: string;
  attention: string;
  country: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  faxNumber: string;
  contactPersons: ContactPerson[];
  remarks: string;
}

interface CustomersProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

const Customers: React.FC<CustomersProps> = ({ onModalStateChange }) => {
  const [searchTerms, setSearchTerms] = useState({
    customerId: "",
    name: "",
    customerType: "",
    createdOn: "",
    createdBy: "",
  });
  const [data, setData] = useState<Customer[]>([]);
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("otherDetails");
  const [newContactPerson, setNewContactPerson] = useState({
    salutation: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    designation: "",
    department: "",
  });

  const [formData, setFormData] = useState<
    Omit<Customer, "id" | "customerId" | "createdOn" | "createdBy">
  >({
    name: "",
    customerType: "Business",
    primaryContactSalutation: "",
    primaryContactFirstName: "",
    primaryContactLastName: "",
    companyName: "",
    displayName: "",
    emailAddress: "",
    phone1: "",
    phone2: "",
    pan: "",
    currency: "",
    paymentTerms: "",
    portalLanguage: "",
    documents: "",
    attention: "",
    country: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    faxNumber: "",
    contactPersons: [],
    remarks: "",
  });

  const [showCustomerView, setShowCustomerView] = useState(false);
const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const itemsPerPage = 5;

  // Sample data
  useEffect(() => {
    setData([
      {
        id: 1,
        customerId: "CUST001",
        name: "John Doe",
        customerType: "Individual",
        createdOn: "2024-01-15",
        createdBy: "Admin",
        primaryContactSalutation: "Mr.",
        primaryContactFirstName: "John",
        primaryContactLastName: "Doe",
        companyName: "John Doe",
        displayName: "John Doe",
        emailAddress: "john.doe@email.com",
        phone1: "1234567890",
        phone2: "",
        pan: "ABCDE1234F",
        currency: "USD",
        paymentTerms: "Net 30",
        portalLanguage: "English",
        documents: "",
        attention: "John Doe",
        country: "USA",
        address: "123 Main St",
        city: "New York",
        state: "NY",
        pinCode: "10001",
        faxNumber: "",
        contactPersons: [],
        remarks: "VIP Customer",
      },
      {
        id: 2,
        customerId: "CUST002",
        name: "ABC Corporation",
        customerType: "Business",
        createdOn: "2024-01-20",
        createdBy: "Manager",
        primaryContactSalutation: "Ms.",
        primaryContactFirstName: "Jane",
        primaryContactLastName: "Smith",
        companyName: "ABC Corporation",
        displayName: "ABC Corp",
        emailAddress: "contact@abccorp.com",
        phone1: "9876543210",
        phone2: "9876543211",
        pan: "FGHIJ5678K",
        currency: "USD",
        paymentTerms: "Net 15",
        portalLanguage: "English",
        documents: "",
        attention: "Jane Smith",
        country: "USA",
        address: "456 Business Ave",
        city: "Los Angeles",
        state: "CA",
        pinCode: "90001",
        faxNumber: "9876543212",
        contactPersons: [],
        remarks: "Corporate client",
      },
    ]);
  }, []);

  useEffect(() => {
    if (onModalStateChange) {
      onModalStateChange(showForm);
    }
  }, [showForm, onModalStateChange]);

  const salutationOptions = ["Mr.", "Ms.", "Mrs.", "Dr.", "Prof."];
  const currencyOptions = ["USD", "EUR", "GBP", "INR", "JPY"];
  const paymentTermsOptions = [
    "Net 15",
    "Net 30",
    "Net 45",
    "Net 60",
    "Due on Receipt",
  ];
  const languageOptions = ["English", "Spanish", "French", "German", "Chinese"];
  const countryOptions = [
    "USA",
    "Canada",
    "UK",
    "Germany",
    "France",
    "India",
    "China",
    "Japan",
  ];
  const stateOptions = [
    "NY",
    "CA",
    "TX",
    "FL",
    "IL",
    "PA",
    "OH",
    "GA",
    "NC",
    "MI",
  ];

  const tabs = [
    { label: "Other Details", key: "otherDetails" },
    { label: "Address", key: "address" },
    { label: "Contact Person", key: "contactPerson" },
    { label: "Bank Details ", key: "bankdetails" },
    { label: "Remarks", key: "remarks" },
  ];

  const handleAddClick = () => {
    setFormData({
      name: "",
      customerType: "Business",
      primaryContactSalutation: "",
      primaryContactFirstName: "",
      primaryContactLastName: "",
      companyName: "",
      displayName: "",
      emailAddress: "",
      phone1: "",
      phone2: "",
      pan: "",
      currency: "",
      paymentTerms: "",
      portalLanguage: "",
      documents: "",
      attention: "",
      country: "",
      address: "",
      city: "",
      state: "",
      pinCode: "",
      faxNumber: "",
      contactPersons: [],
      remarks: "",
    });
    setErrors({});
    setEditId(null);
    setViewMode(false);
    setActiveTab("otherDetails");
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setFormData({
      name: "",
      customerType: "Business",
      primaryContactSalutation: "",
      primaryContactFirstName: "",
      primaryContactLastName: "",
      companyName: "",
      displayName: "",
      emailAddress: "",
      phone1: "",
      phone2: "",
      pan: "",
      currency: "",
      paymentTerms: "",
      portalLanguage: "",
      documents: "",
      attention: "",
      country: "",
      address: "",
      city: "",
      state: "",
      pinCode: "",
      faxNumber: "",
      contactPersons: [],
      remarks: "",
    });
    setErrors({});
    setEditId(null);
    setViewMode(false);
    setActiveTab("otherDetails");
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors: Record<string, string> = {};

    if (!formData.primaryContactFirstName.trim()) {
      newErrors.primaryContactFirstName = "First Name is required.";
      isValid = false;
    }

    if (!formData.primaryContactLastName.trim()) {
      newErrors.primaryContactLastName = "Last Name is required.";
      isValid = false;
    }

    if (!formData.displayName.trim()) {
      newErrors.displayName = "Display Name is required.";
      isValid = false;
    }

    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = "Email Address is required.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailAddress)) {
      newErrors.emailAddress = "Please enter a valid email address.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const customerName =
      formData.customerType === "Business"
        ? formData.companyName || formData.displayName
        : `${formData.primaryContactFirstName} ${formData.primaryContactLastName}`;

    const payload: Customer = {
      id: editId || Date.now(),
      customerId: editId
        ? data.find((item) => item.id === editId)?.customerId ||
          `CUST${String(Date.now()).slice(-3)}`
        : `CUST${String(Date.now()).slice(-3)}`,
      name: customerName,
      createdOn: editId
        ? data.find((item) => item.id === editId)?.createdOn ||
          new Date().toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      createdBy: "Current User",
      ...formData,
    };

    if (editId !== null) {
      setData((prev) =>
        prev.map((item) => (item.id === editId ? payload : item))
      );
    } else {
      setData((prev) => [...prev, payload]);
    }

    handleCancel();
  };

  const handleEdit = (item: Customer) => {
    setFormData({
      name: item.name,
      customerType: item.customerType,
      primaryContactSalutation: item.primaryContactSalutation,
      primaryContactFirstName: item.primaryContactFirstName,
      primaryContactLastName: item.primaryContactLastName,
      companyName: item.companyName,
      displayName: item.displayName,
      emailAddress: item.emailAddress,
      phone1: item.phone1,
      phone2: item.phone2,
      pan: item.pan,
      currency: item.currency,
      paymentTerms: item.paymentTerms,
      portalLanguage: item.portalLanguage,
      documents: item.documents,
      attention: item.attention,
      country: item.country,
      address: item.address,
      city: item.city,
      state: item.state,
      pinCode: item.pinCode,
      faxNumber: item.faxNumber,
      contactPersons: item.contactPersons,
      remarks: item.remarks,
    });
    setErrors({});
    setEditId(item.id);
    setViewMode(false);
    setActiveTab("otherDetails");
    setShowForm(true);
  };

  const handleView = (item: Customer) => {
  setSelectedCustomer(item);
  setShowCustomerView(true);
};

const handleCloseCustomerView = () => {
  setShowCustomerView(false);
  setSelectedCustomer(null);
};

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleRadioChange = (e: {
    target: { name: string; value: string };
  }) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearchChange = (field: string, value: string) => {
    setSearchTerms((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddContactPerson = () => {
    if (
      newContactPerson.firstName &&
      newContactPerson.lastName &&
      newContactPerson.email
    ) {
      const contactPerson: ContactPerson = {
        id: Date.now(),
        ...newContactPerson,
      };
      setFormData((prev) => ({
        ...prev,
        contactPersons: [...prev.contactPersons, contactPerson],
      }));
      setNewContactPerson({
        salutation: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        designation: "",
        department: "",
      });
    }
  };

  const handleContactPersonChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setNewContactPerson((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const filteredData = data.filter((item) => {
    return (
      item.customerId
        .toLowerCase()
        .includes(searchTerms.customerId.toLowerCase()) &&
      item.name.toLowerCase().includes(searchTerms.name.toLowerCase()) &&
      item.customerType
        .toLowerCase()
        .includes(searchTerms.customerType.toLowerCase()) &&
      item.createdOn
        .toLowerCase()
        .includes(searchTerms.createdOn.toLowerCase()) &&
      item.createdBy.toLowerCase().includes(searchTerms.createdBy.toLowerCase())
    );
  });

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
    { label: "Actions", align: "center" },
    { label: "Vendor ID" },
    { label: "Name" },
    { label: "Payment due Period" },
    { label: "Created On" },
    { label: "Created By" },
  ];

  const renderTabContent = (activeTab: string | number) => {
    switch (activeTab) {
      case "otherDetails":
        return (
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                PAN
              </label>
              <div className="w-1/2">
                <input
                  type="text"
                  name="pan"
                  value={formData.pan}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.pan ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Currency
              </label>
              <div className="w-1/2">
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.currency ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="">Select Currency</option>
                  {currencyOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Payment Terms
              </label>
              <div className="w-1/2">
                <select
                  name="paymentTerms"
                  value={formData.paymentTerms}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.paymentTerms ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="">Select Payment Terms</option>
                  {paymentTermsOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Portal Language
              </label>
              <div className="w-1/2">
                <select
                  name="portalLanguage"
                  value={formData.portalLanguage}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.portalLanguage ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="">Select Language</option>
                  {languageOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-start">
              <label
                className="block text-sm font-medium w-48 flex-shrink-0 mt-2 text-[#5e5e5e]"
                style={{ color: "#5E5E5E" }}
              >
                Documents
              </label>
              <div className="w-1/2">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors relative">
                  <FiUpload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">Click to Upload</p>
                  <input
                    type="file"
                    name="documents"
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        documents: e.target.files?.[0]?.name || "",
                      }))
                    }
                    disabled={viewMode}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      case "address":
        return (
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Attention
              </label>
              <div className="w-1/2">
                <input
                  type="text"
                  name="attention"
                  value={formData.attention}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.attention ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Country/Region
              </label>
              <div className="w-1/2">
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.country ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="">Select Country</option>
                  {countryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-start">
              <label className="block text-sm font-medium w-48 flex-shrink-0 mt-2 text-[#5e5e5e]">
                Address
              </label>
              <div className="w-1/2">
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={viewMode}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.address ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                City
              </label>
              <div className="w-1/2">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.city ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                State
              </label>
              <div className="w-1/2">
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.state ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="">Select State</option>
                  {stateOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Pin Code
              </label>
              <div className="w-1/2">
                <input
                  type="text"
                  name="pinCode"
                  value={formData.pinCode}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.pinCode ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Fax Number
              </label>
              <div className="w-1/2">
                <input
                  type="text"
                  name="faxNumber"
                  value={formData.faxNumber}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.faxNumber ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
          </div>
        );
      case "contactPerson":
        return (
          <div className="space-y-4">
            {/* Contact Persons Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="p-3 text-left border border-gray-300 text-[#5e5e5e] font-normal">
                      Salutation
                    </th>
                    <th className="p-3 text-left border border-gray-300 text-[#5e5e5e] font-normal">
                      First Name
                    </th>
                    <th className="p-3 text-left border border-gray-300 text-[#5e5e5e] font-normal">
                      Last Name
                    </th>
                    <th className="p-3 text-left border border-gray-300 text-[#5e5e5e] font-normal">
                      Email Address
                    </th>
                    <th className="p-3 text-left border border-gray-300 text-[#5e5e5e] font-normal">
                      Phone No.
                    </th>
                    <th className="p-3 text-left border border-gray-300 text-[#5e5e5e] font-normal">
                      Designation
                    </th>
                    <th className="p-3 text-left border border-gray-300 text-[#5e5e5e] font-normal">
                      Department
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {formData.contactPersons.map((person) => (
                    <tr key={person.id}>
                      <td className="p-3 border border-gray-300">
                        {person.salutation}
                      </td>
                      <td className="p-3 border border-gray-300">
                        {person.firstName}
                      </td>
                      <td className="p-3 border border-gray-300">
                        {person.lastName}
                      </td>
                      <td className="p-3 border border-gray-300">
                        {person.email}
                      </td>
                      <td className="p-3 border border-gray-300">
                        {person.phone}
                      </td>
                      <td className="p-3 border border-gray-300">
                        {person.designation}
                      </td>
                      <td className="p-3 border border-gray-300">
                        {person.department}
                      </td>
                    </tr>
                  ))}
                  {!viewMode && (
                    <tr>
                      <td className="p-3 border border-gray-300">
                        <select
                          name="salutation"
                          value={newContactPerson.salutation}
                          onChange={handleContactPersonChange}
                          className="w-full px-2 py-1 border rounded border-gray-300"
                        >
                          <option value="">Select</option>
                          {salutationOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-3 border border-gray-300">
                        <input
                          type="text"
                          name="firstName"
                          value={newContactPerson.firstName}
                          onChange={handleContactPersonChange}
                          className="w-full px-2 py-1 border rounded border-gray-300"
                        />
                      </td>
                      <td className="p-3 border border-gray-300">
                        <input
                          type="text"
                          name="lastName"
                          value={newContactPerson.lastName}
                          onChange={handleContactPersonChange}
                          className="w-full px-2 py-1 border rounded border-gray-300"
                        />
                      </td>
                      <td className="p-3 border border-gray-300">
                        <input
                          type="email"
                          name="email"
                          value={newContactPerson.email}
                          onChange={handleContactPersonChange}
                          className="w-full px-2 py-1 border rounded border-gray-300"
                        />
                      </td>
                      <td className="p-3 border border-gray-300">
                        <input
                          type="text"
                          name="phone"
                          value={newContactPerson.phone}
                          onChange={handleContactPersonChange}
                          className="w-full px-2 py-1 border rounded border-gray-300"
                        />
                      </td>
                      <td className="p-3 border border-gray-300">
                        <input
                          type="text"
                          name="designation"
                          value={newContactPerson.designation}
                          onChange={handleContactPersonChange}
                          className="w-full px-2 py-1 border rounded border-gray-300"
                        />
                      </td>
                      <td className="p-3 border border-gray-300">
                        <input
                          type="text"
                          name="department"
                          value={newContactPerson.department}
                          onChange={handleContactPersonChange}
                          className="w-full px-2 py-1 border rounded border-gray-300"
                        />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {!viewMode && (
              <button
                type="button"
                onClick={handleAddContactPerson}
                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-2">
                  <FiPlus className="text-blue-500" size={16} />
                </div>
                Add Contact Person
              </button>
            )}
          </div>
        );

      case "bankdetails":
        return (
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Account Holder Name
              </label>
              <div className="w-1/2">
                <input
                  type="text"
                  name="attention"
                  value={formData.attention}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.attention ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Bank Name
              </label>
              <div className="w-1/2">
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.country ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="">Select Banks</option>
                  {countryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex items-start">
              <label className="block text-sm font-medium w-48 flex-shrink-0 mt-2 text-[#5e5e5e]">
                Account Number
              </label>
              <div className="w-1/2">
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={viewMode}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.address ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                Re-Enter Account Number
              </label>
              <div className="w-1/2">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.city ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
            <div className="flex items-center">
              <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
                IFSC Code
              </label>
              <div className="w-1/2">
                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.state ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="">Select State</option>
                  {stateOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        );

      case "remarks":
        return (
          <div className="space-y-4">
            <div className="flex items-start">
              <label className="block text-sm font-medium w-48 flex-shrink-0 mt-2 text-[#5e5e5e]">
                Remark (For Internal Use)
              </label>
              <div className="w-1/2">
                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  disabled={viewMode}
                  rows={5}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.remarks ? "border-red-500" : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (showCustomerView && selectedCustomer) {
  return (
    <CustomerView 
      customer={selectedCustomer} 
      onClose={handleCloseCustomerView} 
    />
  );
}

  if (showForm) {
    return (
      <div className="pl-3 bg-white min-h-screen">
        <h1 className="text-2xl font-medium mb-6 text-left">
          {viewMode
            ? "View Customer"
            : editId
            ? "Edit Customer"
            : "New Customer"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Customer Type */}
          <div className="flex items-center mb-6">
            <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]" >
              Customer Type
            </label>
            <div className="flex-1">
              <div className="flex space-x-6">
                {["Business", "Individual"].map((option) => (
                  <div key={option} className="flex items-center">
                    <input
                      type="radio"
                      id={option}
                      name="customerType"
                      value={option}
                      checked={formData.customerType === option}
                      onChange={(e) =>
                        handleRadioChange({
                          target: {
                            name: "customerType",
                            value: e.target.value,
                          },
                        })
                      }
                      disabled={viewMode}
                      className="h-4 w-4 accent-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label
                      htmlFor={option}
                      className="ml-2 text-sm text-[#5e5e5e]"
                    >
                      {option}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Contact */}
          <div className="flex items-start mb-6">
            <label className="block text-sm font-medium w-48 flex-shrink-0 mt-2 text-[#5e5e5e]">
              Primary Contact
            </label>
            <div className="flex-1 grid grid-cols-3 gap-4">
              <div>
                <select
                  name="primaryContactSalutation"
                  value={formData.primaryContactSalutation}
                  onChange={handleChange}
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.primaryContactSalutation
                      ? "border-red-500"
                      : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                >
                  <option value="" className="text-[#5e5e5e]">Select Salutation</option>
                  {salutationOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <input
                  type="text"
                  name="primaryContactFirstName"
                  value={formData.primaryContactFirstName}
                  onChange={handleChange}
                  placeholder="First Name"
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md  ${
                    errors.primaryContactFirstName
                      ? "border-red-500"
                      : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
              <div>
                <input
                  type="text"
                  name="primaryContactLastName"
                  value={formData.primaryContactLastName}
                  onChange={handleChange}
                  placeholder="Last Name"
                  disabled={viewMode}
                  className={`w-full px-3 py-2 border rounded-md ${
                    errors.primaryContactLastName
                      ? "border-red-500"
                      : "border-gray-300"
                  } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
                />
              </div>
            </div>
          </div>

          {/* Company Name */}
          <div className="flex items-center mb-6">
            <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
              Company Name
            </label>
            <div className="w-1/2">
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                disabled={viewMode}
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.companyName ? "border-red-500" : "border-gray-300"
                } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
              />
            </div>
          </div>

          {/* Display Name */}
          <div className="flex items-center mb-6">
            <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
              Display Name
            </label>
            <div className="w-1/2">
              <input
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleChange}
                required
                disabled={viewMode}
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.displayName ? "border-red-500" : "border-gray-300"
                } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="flex items-center mb-6">
            <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
              Email Address
            </label>
            <div className="w-1/2">
              <input
                type="email"
                name="emailAddress"
                value={formData.emailAddress}
                onChange={handleChange}
                required
                disabled={viewMode}
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.emailAddress ? "border-red-500" : "border-gray-300"
                } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
              />
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center mb-6">
            <label className="block text-sm font-medium w-48 flex-shrink-0 text-[#5e5e5e]">
              Phone
            </label>
            <div className="flex-1 grid grid-cols-2 gap-4 max-w-md">
              <input
                type="text"
                name="phone1"
                value={formData.phone1}
                onChange={handleChange}
                disabled={viewMode}
                placeholder="Primary Phone"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.phone1 ? "border-red-500" : "border-gray-300"
                } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
              />
              <input
                type="text"
                name="phone2"
                value={formData.phone2}
                onChange={handleChange}
                disabled={viewMode}
                placeholder="Secondary Phone"
                className={`w-full px-3 py-2 border rounded-md ${
                  errors.phone2 ? "border-red-500" : "border-gray-300"
                } ${viewMode ? "bg-gray-100 cursor-not-allowed" : ""}`}
              />
            </div>
          </div>

          {/* Tabs */}
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            renderContent={renderTabContent}
          />

          {/* Form Buttons */}
          {!viewMode && (
            <div className="flex justify-center space-x-4 pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-[#7991BB] text-white rounded hover:bg-blue-500"
              >
                Save
              </button>
            </div>
          )}

          {viewMode && (
            <div className="flex justify-center pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white">
      <div className="flex justify-between items-center">
        <TopSearch
          onSearch={() => setShowFilterRow((prev) => !prev)}
          onButtonClick={handleAddClick}
          buttons={["New Customer"]}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(filteredData.length / itemsPerPage)}
          totalItems={filteredData.length}
          onPageChange={setCurrentPage}
        />
      </div>



{/* search button */}
      <div className="overflow-x-auto mt-4">
        <table className="min-w-full table-auto">
          <TableHead columns={columns} />
          <tbody>
            {showFilterRow && (
              <tr>
                <td className="p-2 border-b border-gray-400 text-center" />
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.customerId}
                    onChange={(e) =>
                      handleSearchChange("customerId", e.target.value)
                    }
                    placeholder="Search Customer ID"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.name}
                    onChange={(e) => handleSearchChange("name", e.target.value)}
                    placeholder="Search Name"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.customerType}
                    onChange={(e) =>
                      handleSearchChange("customerType", e.target.value)
                    }
                    placeholder="Search Customer Type"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.createdOn}
                    onChange={(e) =>
                      handleSearchChange("createdOn", e.target.value)
                    }
                    placeholder="Search Created On"
                    className="w-full px-2 py-1 text-sm border rounded border-gray-300"
                  />
                </td>
                <td className="p-2 border-b border-gray-400">
                  <input
                    value={searchTerms.createdBy}
                    onChange={(e) =>
                      handleSearchChange("createdBy", e.target.value)
                    }
                    placeholder="Search Created By"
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
                  <td className="p-3 border-b border-gray-400">
                    {item.customerId}
                  </td>
                  <td className="p-3 border-b border-gray-400">{item.companyName}</td>
                  <td className="p-3 border-b border-gray-400">
                    {item.customerType}
                  </td>
                  <td className="p-3 border-b border-gray-400">
                    {item.createdOn}
                  </td>
                  <td className="p-3 border-b border-gray-400">
                    {item.createdBy}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-4 text-gray-500"
                >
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

export default Customers;
