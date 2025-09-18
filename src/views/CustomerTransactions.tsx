import React, { useState } from "react";
import { ChevronDown, ChevronRight, Plus } from "lucide-react";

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

interface CustomerTransactionsProps {
  customer: Customer;
}

interface TransactionSection {
  id: string;
  title: string;
  fields: string[];
  emptyMessage: string;
}

const CustomerTransactions: React.FC<CustomerTransactionsProps> = ({ customer }) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const transactionSections: TransactionSection[] = [
    {
      id: 'invoices',
      title: 'Invoices',
      fields: ['Date', 'Invoice Number', 'Order Number', 'Amount', 'Balance Due', 'Status'],
      emptyMessage: 'There is no invoices'
    },
    {
      id: 'customer-payments',
      title: 'Customer Payments',
      fields: ['Date', 'Payment Number', 'Reference Number', 'Payment Mode', 'Amount', 'Unused Amount'],
      emptyMessage: 'There are no customer payments'
    },
    {
      id: 'quotes',
      title: 'Quotes',
      fields: ['Date', 'Quotes', 'Reference Number', 'Amount', 'Status'],
      emptyMessage: 'There are no quotes'
    },
    {
      id: 'sales-orders',
      title: 'Sales Orders',
      fields: ['Date', 'Shipment Date', 'Reference Number', 'Sales Order', 'Amount', 'Status'],
      emptyMessage: 'There are no sales orders'
    },
    {
      id: 'delivery-challans',
      title: 'Delivery Challans',
      fields: ['Date', 'Delivery Challan', 'Reference Number', 'Amount', 'Status'],
      emptyMessage: 'There are no delivery challans'
    },
    {
      id: 'recurring-invoices',
      title: 'Recurring Invoices',
      fields: ['Profile Name', 'Frequency', 'Last Invoice Date', 'Next Invoice Date', 'Status'],
      emptyMessage: 'There are no recurring invoices'
    },
    {
      id: 'expenses',
      title: 'Expenses',
      fields: ['Date', 'Expense Category', 'Invoice Number', 'Amount', 'Status'],
      emptyMessage: 'There are no expenses'
    },
    {
      id: 'recurring-expenses',
      title: 'Recurring Expenses',
      fields: ['Profile Name', 'Expense Category', 'Frequency', 'Last Invoice Date', 'Next Invoice Date', 'Status'],
      emptyMessage: 'There are no recurring expenses'
    },
    {
      id: 'journals',
      title: 'Journals',
      fields: ['Date', 'Journal Number', 'Reference Number', 'Debit', 'Credit'],
      emptyMessage: 'There are no journals'
    },
    {
      id: 'bills',
      title: 'Bills',
      fields: ['Date', 'Bill', 'Order Number', 'Vendor Name', 'Amount', 'Customer Associated Line Items Total', 'Balance Due'],
      emptyMessage: 'There are no bills'
    },
    {
      id: 'credit-notes',
      title: 'Credit Notes',
      fields: ['Date', 'Credit Note Number', 'Reference Number', 'Balance', 'Status'],
      emptyMessage: 'There are no credit notes'
    }
  ];

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const handleNewClick = (sectionTitle: string) => {
    console.log(`Creating new ${sectionTitle}`);
    // Add your logic here for creating new items
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center space-x-2 mb-6">
        <span className="text-gray-800 font-medium">Go to transactions</span>
        <ChevronDown className="w-4 h-4 text-gray-800" />
      </div>

      {/* Transaction Sections */}
      <div className="space-y-2">
        {transactionSections.map((section) => {
          const isExpanded = expandedSections.has(section.id);
          
          return (
            <div key={section.id} className="border border-gray-200 rounded bg-[#F4F4F4]">
              {/* Section Header */}
              <div 
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-[#E7E6E6] transition-colors"
                onClick={() => toggleSection(section.id)}
              >
                <div className="flex items-center space-x-3">
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  )}
                  <span className="text-[#5e5e5e] font-medium">{section.title}</span>
                </div>
                
                {isExpanded && (
                  <div 
                    className="flex items-center space-x-2 text-black"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNewClick(section.title);
                    }}
                  >
                    <div className="w-5 h-5 rounded-full border border-gray-800 flex items-center justify-center">
                      <Plus className="w-3 h-3 text-gray-800" />
                    </div>
                    <span className="text-sm font-medium">New</span>
                  </div>
                )}
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="">
                  {/* Table Header */}
                  <div className="bg-gray-100 border border-b border-gray-200 px-4 py-3">
                    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${section.fields.length}, 1fr)` }}>
                      {section.fields.map((field, index) => (
                        <div key={index} className="text-sm font-medium text-[#5e5e5e]">
                          {field}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Table Content */}
                  <div className="p-8">
                    <div className="text-center text-gray-500">
                      {section.emptyMessage}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CustomerTransactions;