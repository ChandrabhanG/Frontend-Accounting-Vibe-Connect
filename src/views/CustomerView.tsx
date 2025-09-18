import React from "react";
import Tabs from "../components/Tabs";
import { User, X } from "lucide-react";

// Import tab components (you'll need to create these)
import CustomerOverview from "./CustomerOverview";
import CustomerComments from "./CustomerComments";
import CustomerTransactions from "./CustomerTransactions";
import CustomerMails from "./CustomerMails";
import CustomerStatement from "./CustomerStatement";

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

interface CustomerViewProps {
  customer: Customer;
  onClose: () => void;
}

const CustomerView: React.FC<CustomerViewProps> = ({ customer, onClose }) => {
  const [activeTab, setActiveTab] = React.useState("overview");
  const [isEditTemplateMode, setIsEditTemplateMode] = React.useState(false);

  const tabs = [
    { label: "Overview", key: "overview" },
    { label: "Comments", key: "comments" },
    { label: "Transactions", key: "transactions" },
    { label: "Mails", key: "mails" },
    { label: "Statement", key: "statement" },
  ];

  const renderTabContent = (activeTab: string | number) => {
    switch (activeTab) {
      case "overview":
        return <CustomerOverview customer={customer} />;
      case "comments":
        return <CustomerComments customer={customer} />;
      case "transactions":
        return <CustomerTransactions customer={customer} />;
      case "mails":
        return <CustomerMails customer={customer} />;
      case "statement":
        return (
          <CustomerStatement 
            customer={customer} 
            onEditTemplateChange={setIsEditTemplateMode}
            startInEditMode={isEditTemplateMode}
          />
        );
      default:
        return <CustomerOverview customer={customer} />;
    }
  };

  // Determine background color based on active tab
  const getRightContentBgColor = () => {
    return activeTab === "mails" || activeTab === "statement" 
      ? "bg-white" 
      : "bg-[#F4F4F4] rounded-lg shadow-md p-6";
  };

  // If in edit template mode, render full-width statement component
  if (isEditTemplateMode && activeTab === "statement") {
    return (
      <div className="min-h-screen bg-white">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:cursor-pointer transition z-50"
          aria-label="Close"
        >
          <X className="w-5 h-5 mt-15 text-gray-600" />
        </button>
        
        {/* Full width statement component in edit mode */}
        <div className="w-full">
          <CustomerStatement 
            customer={customer} 
            onEditTemplateChange={setIsEditTemplateMode}
            startInEditMode={true}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-31 right-4 p-2 rounded-full hover:cursor-pointer transition"
        aria-label="Close"
      >
        <X className="w-5 h-5 text-gray-600" />
      </button>

      {/* Top Tabs */}
      <div className="-mb-5 -mt-5">
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          renderContent={() => null} // We'll handle content rendering separately
        />
      </div>

      {/* Main Content - 30% Left, 70% Right */}
      <div className="flex gap-6 h-full">
        {/* Left Sidebar - 30% */}
        <div className="w-[30%] flex-shrink-0">
          <div className="bg-[#F4F4F4] rounded-lg shadow-md p-6">
            {/* Company Header */}
            <div className="flex items-center mb-6">
              <div className="w-15 h-15 bg-[#7991BB] rounded flex items-center justify-center mr-3">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-gray-800">
                {customer.companyName || customer.displayName}
              </h2>
            </div>

            {/* Address Section */}
            <div className="mb-6 ">
              <h3 className="text-sm font-medium text-black mb-3">Address</h3>
              <div className="bg-gray-50 rounded p-4 space-y-3  border border-gray-300">
                <div>
                  <p className="text-xs text-black font-medium mb-1">
                    Billing Address
                  </p>
                  <p className="text-sm text-gray-600 cursor-pointer hover:underline">
                    {customer.address
                      ? `${customer.address}, ${customer.city}, ${customer.state} ${customer.pinCode}`
                      : "No Billing Address - New Address"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-black mb-1">
                    Shipping Address
                  </p>
                  <p className="text-sm text-gray-600 cursor-pointer hover:underline">
                    No Shipping Address -{" "}
                    <span className="text-blue-800">New Address</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Other Details Section */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-black mb-3">
                Other Details
              </h3>
              <div className="bg-gray-50 rounded p-4 border border-gray-300 space-y-2">
                <div className="flex justify-left">
                  <span className="text-sm text-black">Customer Type: </span>
                  <span className="text-sm ml-1.5">
                    {customer.customerType}
                  </span>
                </div>
                <div className="flex justify-left">
                  <span className="text-sm text-black">Default Currency:</span>
                  <span className="text-sm ml-1.5">
                    {customer.currency || "N/A"}
                  </span>
                </div>
                <div className="flex justify-left">
                  <span className="text-sm text-black">Portal Status:</span>
                  <span className="text-sm ml-1.5">Active</span>
                </div>
                <div className="flex justify-left">
                  <span className="text-sm text-black">Portal Language:</span>
                  <span className="text-sm ml-1.5">
                    {customer.portalLanguage || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-black mb-3">Contact</h3>
              <div className="bg-gray-50 rounded p-4 min-h-[80px] border border-gray-300">
                {/* Empty box for contact information */}
                <p className="text-sm text-gray-400">No contact information</p>
              </div>
            </div>

            {/* Record Info Section */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-black mb-3">
                Record Info
              </h3>
              <div className="bg-gray-50 rounded p-4 space-y-2 border border-gray-300">
                <div className="flex justify-left">
                  <span className="text-sm text-black">Customer ID:</span>
                  <span className="text-sm ml-1.5">{customer.customerId}</span>
                </div>
                <div className="flex justify-left">
                  <span className="text-sm text-black">Created On:</span>
                  <span className="text-sm ml-1.5">{customer.createdOn}</span>
                </div>
                <div className="flex justify-left">
                  <span className="text-sm text-black">Created By:</span>
                  <span className="text-sm ml-1.5">{customer.createdBy}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content - 70% */}
        <div className="w-[70%] flex-grow">
          <div className={`${getRightContentBgColor()} `}>
            {renderTabContent(activeTab)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerView;