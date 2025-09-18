import React, { useState } from 'react';
import { Calendar, ChevronDown, Search, X, Star, AlertTriangle, Upload, Bold, Italic, Underline, Link, Table, AlignLeft, Plus, Strikethrough, Type } from 'lucide-react';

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
  contactPersons: any[];
  remarks: string;
}

interface CustomerStatementProps {
  customer: Customer;
  onEditTemplateChange?: (isEditMode: boolean) => void;
  startInEditMode?: boolean;
}

const CustomerStatement: React.FC<CustomerStatementProps> = ({ customer, onEditTemplateChange, startInEditMode = false }) => {
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showEditConfirmModal, setShowEditConfirmModal] = useState(false);
  const [showEditTemplate, setShowEditTemplate] = useState(startInEditMode);
  const [showAnnexureModal, setShowAnnexureModal] = useState(false);
  const [selectedSidebarItem, setSelectedSidebarItem] = useState('general');
  const [expandedDropdowns, setExpandedDropdowns] = useState<{[key: string]: boolean}>({
    general: true,
    templateProperties: true
  });

  const toggleDropdown = (key: string) => {
    setExpandedDropdowns(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleCustomizeClick = (option: string) => {
    if (option === 'Change Template') {
      setShowTemplateModal(true);
    } else if (option === 'Edit Template') {
      setShowEditConfirmModal(true);
    }
  };

  const handleEditProceed = () => {
    setShowEditConfirmModal(false);
    setShowEditTemplate(true);
    onEditTemplateChange?.(true);
  };

  const sidebarItems = [
    { key: 'general', label: 'General', icon: '⚙️' },
    { key: 'header-footer', label: 'Header & Footer', icon: '📄' },
    { key: 'transaction-details', label: 'Transaction Details', icon: '💼' },
    { key: 'table', label: 'Table', icon: '📊' },
    { key: 'other-details', label: 'Other Details', icon: '📝' }
  ];

  // Render the original statement content
  const renderStatementContent = () => (
    <div className="p-6 bg-white">
      {/* Top Controls */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          <select className="border border-gray-300 rounded pl-10 pr-8 py-2 appearance-none">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Quarter</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
        <div className="relative">
          <select className="border border-gray-300 rounded px-3 py-2 pr-8 appearance-none">
            <option>Filter By: All</option>
            <option>Filter By: Paid</option>
            <option>Filter By: Unpaid</option>
          </select>
          <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Header */}
      <div className="text-center mb-3">
        <h2 className="text-xl font-semibold mb-2">Vendor Statement for Mr. Ram</h2>
        <p className="text-gray-600 mb-4">From 01/06/2025 To 30/06/2025</p>
        {!showEditTemplate && (
          <div className="flex justify-end">
            <div className="relative">
              <select 
                className="bg-[#7991BB] text-white px-3 py-2 rounded appearance-none pr-5 hover-custom-select"
                onChange={(e) => handleCustomizeClick(e.target.value)}
                defaultValue=""
              >
                <option value="" disabled>Customize</option>
                <option value="Standard Template">Standard Template</option>
                <option value="Change Template">Change Template</option>
                <option value="Edit Template">Edit Template</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
              <style jsx>{`
                .hover-custom-select option {
                  background-color: #D9D9D9;
                  color: #000;
                }
                .hover-custom-select option:hover {
                  background-color: #7991BB !important;
                  color: white !important;
                }
              `}</style>
            </div>
          </div>
        )}
      </div>

      {/* Statement Card */}
      <div className="bg-white p-6">
        {/* From Address */}
        <div className="text-right mb-6">
          <div className="text-sm">
            <p className="font-semibold">ABC Company Ltd</p>
            <p>Tamil Nadu, India</p>
            <p>Phone: +91 98765 43210</p>
            <p>Email: contact@abccompany.com</p>
          </div>
        </div>

        {/* Statement Header */}
        <div className="mb-6 flex justify-between items-start">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm">To</p>
              <p className='text-sm mb-2 text-blue-600 font-medium'>Mr. Ram</p>
            </div>
          </div>
          
          {/* Gray box for Statement of Accounts section */}
          <div className="bg-gray-100 inline-block py-1">
            <h3 className="text-lg font-semibold mb-2 tracking-wider">Statement of Accounts</h3>
            <hr className="border-black mb-2" />
            <p className="text-sm text-right text-gray-600 mb-2">01/06/2025 To 30/06/2025</p>
            <hr className="border-black" />
          </div>
        </div>

        {/* Account Summary */}
        <div className="mb-6 w-96 ml-135">
          <div className="bg-gray-100 px-4 py-2 font-semibold text-sm">Account Summary</div>
          <div className="bg-white">
            <div className="flex justify-between px-4 py-2">
              <span className="text-sm">Opening Balance</span>
              <span className="text-sm">Rs. 15,000.00</span>
            </div>
            <div className="flex justify-between px-4 py-2">
              <span className="text-sm">Invoiced Amount</span>
              <span className="text-sm">Rs. 25,000.00</span>
            </div>
            <div className="flex justify-between px-4 py-2">
              <span className="text-sm">Amount Received</span>
              <span className="text-sm">Rs. 20,000.00</span>
            </div>
            <hr className="border-black mx-4" />
            <div className="flex justify-between px-4 py-2 font-semibold">
              <span className="text-sm">Balance Due</span>
              <span className="text-sm">Rs. 20,000.00</span>
            </div>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="mb-4">
          <table className="w-full">
            <thead>
              <tr className="bg-black text-white">
                <th className="px-3 py-2 text-left text-sm">Date</th>
                <th className="px-3 py-2 text-left text-sm">Transactions</th>
                <th className="px-3 py-2 text-left text-sm">Details</th>
                <th className="px-3 py-2 text-right text-sm">Amount</th>
                <th className="px-3 py-2 text-right text-sm">Payments</th>
                <th className="px-3 py-2 text-right text-sm">Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white">
                <td className="px-3 py-2 text-sm">01/06/2025</td>
                <td className="px-3 py-2 text-sm">Opening Balance</td>
                <td className="px-3 py-2 text-sm">-</td>
                <td className="px-3 py-2 text-sm text-right">-</td>
                <td className="px-3 py-2 text-sm text-right">-</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 15,000.00</td>
              </tr>
              <tr className="bg-gray-100">
                <td className="px-3 py-2 text-sm">05/06/2025</td>
                <td className="px-3 py-2 text-sm">Invoice</td>
                <td className="px-3 py-2 text-sm">INV-001</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 10,000.00</td>
                <td className="px-3 py-2 text-sm text-right">-</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 25,000.00</td>
              </tr>
              <tr className="bg-white">
                <td className="px-3 py-2 text-sm">10/06/2025</td>
                <td className="px-3 py-2 text-sm">Payment</td>
                <td className="px-3 py-2 text-sm">Payment Received</td>
                <td className="px-3 py-2 text-sm text-right">-</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 5,000.00</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 20,000.00</td>
              </tr>
              <tr className="bg-gray-100">
                <td className="px-3 py-2 text-sm">15/06/2025</td>
                <td className="px-3 py-2 text-sm">Invoice</td>
                <td className="px-3 py-2 text-sm">INV-002</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 15,000.00</td>
                <td className="px-3 py-2 text-sm text-right">-</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 35,000.00</td>
              </tr>
              <tr className="bg-white">
                <td className="px-3 py-2 text-sm">20/06/2025</td>
                <td className="px-3 py-2 text-sm">Payment</td>
                <td className="px-3 py-2 text-sm">Payment Received</td>
                <td className="px-3 py-2 text-sm text-right">-</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 15,000.00</td>
                <td className="px-3 py-2 text-sm text-right">Rs. 20,000.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Balance Due */}
        <div className="text-right">
          <p className="font-semibold">Balance Due: Rs. 20,000.00</p>
        </div>
      </div>
    </div>
  );

  if (showEditTemplate) {
    return (
      <div className="flex h-full bg-[#F4F4F4]">
        {/* Left Sidebar */}
        <div className="w-24 bg-gray-100 border border-gray-300 rounded-lg flex flex-col items-center py-6">
          {sidebarItems.map((item, index) => (
            <div
              key={item.key}
              className={`w-16 h-16 mb-6 flex flex-col items-center justify-center cursor-pointer rounded-lg transition-colors ${
                selectedSidebarItem === item.key ? 'bg-[#7991BB] text-white' : 'hover:bg-gray-200'
              } ${index === 0 ? '' : 'mt-3'} ${index === sidebarItems.length - 1 ? 'mb-auto' : ''}`}
              onClick={() => setSelectedSidebarItem(item.key)}
              style={{
                marginBottom: index === sidebarItems.length - 1 ? 'auto' : '1.5rem'
              }}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-xs mt-1 text-center">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Expandable Sidebar - Made wider */}
        <div className="w-96 bg-[#F4F4F4]  rounded-r-lg overflow-y-auto">
          {selectedSidebarItem === 'general' && (
            <div className="p-4">
              {/* Template Properties */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 bg-[#F4F4F4] border border-gray-300 rounded"
                  onClick={() => toggleDropdown('templateProperties')}
                >
                  <span className="font-medium text-[#5E5E5E]">Template Properties</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.templateProperties ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.templateProperties && (
                  <div className="mt-2 space-y-4 text-[#5E5E5E]">
                    <div>
                      <label className="block text-sm font-medium mb-1">Template Name</label>
                      <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="Standard Template" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Paper Size</label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input type="radio" name="paperSize" value="A5" className="mr-2 accent-blue-600" />
                          A5
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="paperSize" value="A4" className="mr-2 accent-blue-600" defaultChecked />
                          A4
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="paperSize" value="Letter" className="mr-2 accent-blue-600" />
                          Letter
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Orientation</label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input type="radio" name="orientation" value="Portrait" className="mr-2 accent-blue-600" defaultChecked />
                          Portrait
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="orientation" value="Landscape" className="mr-2 accent-blue-600" />
                          Landscape
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Margins: (in inches)</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs">Top</label>
                          <input type="text" className="w-full border border-gray-300 rounded px-2 py-1" defaultValue="0.5" />
                        </div>
                        <div>
                          <label className="text-xs">Bottom</label>
                          <input type="text" className="w-full border border-gray-300 rounded px-2 py-1" defaultValue="0.5" />
                        </div>
                        <div>
                          <label className="text-xs">Left</label>
                          <input type="text" className="w-full border border-gray-300 rounded px-2 py-1" defaultValue="0.5" />
                        </div>
                        <div>
                          <label className="text-xs">Right</label>
                          <input type="text" className="w-full border border-gray-300 rounded px-2 py-1" defaultValue="0.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Font */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 rounded border border-gray-300"
                  onClick={() => toggleDropdown('font')}
                >
                  <span className="font-medium text-[#5E5E5E]">Font</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.font ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.font && (
                  <div className="mt-2 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">PDF Font</label>
                      <select className="w-full border border-gray-300 rounded px-3 py-2">
                        <option>Arial</option>
                        <option>Times New Roman</option>
                        <option>Helvetica</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Label Color</label>
                      <div className="flex">
                        <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#000000" />
                        <div className="w-10 h-10 bg-black border border-gray-300 rounded-r"></div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Font Color</label>
                      <div className="flex">
                        <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#333333" />
                        <div className="w-10 h-10 bg-gray-700 border border-gray-300 rounded-r"></div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Font Size</label>
                      <div className="flex">
                        <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="12" />
                        <div className="px-3 py-2 bg-gray-100 border border-gray-300 rounded-r text-sm">pt</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Background */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => toggleDropdown('background')}
                >
                  <span className="font-medium text-[#5E5E5E]">Background</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.background ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.background && (
                  <div className="mt-2">
                    <label className="block text-sm font-medium mb-1">Background Color</label>
                    <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="#FFFFFF" />
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedSidebarItem === 'header-footer' && (
            <div className="p-4 text-[#5E5E5E]">
              {/* Header */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => toggleDropdown('header')}
                >
                  <span className="font-medium text-[#5E5E5E]">Header</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.header ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.header && (
                  <div className="mt-2 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Background Image</label>
                      <div className="flex space-x-2">
                        <button className="px-3 py-2 border border-gray-300 rounded text-sm">Choose from Desktop</button>
                        <button className="px-3 py-2 border border-gray-300 rounded text-sm">Choose from Gallery</button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Image Position</label>
                      <select className="w-full border border-gray-300 rounded px-3 py-2">
                        <option>Top Left</option>
                        <option>Top Center</option>
                        <option>Top Right</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Background Color</label>
                      <div className="flex">
                        <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#FFFFFF" />
                        <div className="w-10 h-10 bg-white border border-gray-300 rounded-r"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => toggleDropdown('footer')}
                >
                  <span className="font-medium text-[#5E5E5E]">Footer</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.footer ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.footer && (
                  <div className="mt-2 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Font Size</label>
                      <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="10" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Font Color</label>
                      <div className="flex">
                        <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#666666" />
                        <div className="w-10 h-10 bg-gray-600 border border-gray-300 rounded-r"></div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Background Image</label>
                      <div className="flex space-x-2">
                        <button className="px-3 py-2 text-[#5E5E5E] border border-gray-300 rounded text-sm">Choose from Desktop</button>
                        <button className="px-3 py-2 text-[#5E5E5E] border border-gray-300 rounded text-sm">Choose from Gallery</button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Image Position</label>
                      <select className="w-full border border-gray-300 rounded px-3 py-2">
                        <option>Bottom Left</option>
                        <option>Bottom Center</option>
                        <option>Bottom Right</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Background Color</label>
                      <div className="flex">
                        <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#FFFFFF" />
                        <div className="w-10 h-10 bg-white border border-gray-300 rounded-r"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedSidebarItem === 'transaction-details' && (
            <div className="p-4 text-[#5E5E5E]">
              {/* Organization Details */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => toggleDropdown('organizationDetails')}
                >
                  <span className="font-medium">Organization Details</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.organizationDetails ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.organizationDetails && (
                  <div className="mt-2 space-y-4">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-blue-500" id="showOrgLogo" />
                      <label htmlFor="showOrgLogo" className="text-sm">Show Organization Logo</label>
                    </div>
                    <div className="border-2 border-dashed border-gray-300 rounded p-6 text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-500">Upload logo</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-blue-500" id="showOrgName" />
                      <label htmlFor="showOrgName" className="text-sm">Show Organization Name</label>
                    </div>
                    <div className="flex space-x-2">
                      <div className="flex-1">
                        <label className="block text-sm font-medium mb-1">Color</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="#000000" />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-medium mb-1">Font Size</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="16" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Vendor Details */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => toggleDropdown('vendorDetails')}
                >
                  <span className="font-medium">Vendor Details</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.vendorDetails ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.vendorDetails && (
                  <div className="mt-2 space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Font Color</label>
                      <div className="flex">
                        <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#333333" />
                        <div className="w-10 h-10 bg-gray-700 border border-gray-300 rounded-r"></div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Font Size</label>
                      <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="12" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Bill To</label>
                      <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="Bill To:" />
                    </div>
                  </div>
                )}
              </div>

              {/* Document Details */}
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => toggleDropdown('documentDetails')}
                >
                  <span className="font-medium">Document Details</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.documentDetails ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.documentDetails && (
                  <div className="mt-2 space-y-4">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" className="accent-blue-500" id="showDocLogo" />
                      <label htmlFor="showDocLogo" className="text-sm">Show Organization Logo</label>
                    </div>
                    <div className="border border-gray-300 rounded p-4">
                      <p className="text-center font-medium">Statement of Accounts</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Document Title</h4>
                      <div className="flex space-x-2">
                        <div className="flex-1">
                          <label className="block text-sm mb-1">Font Size</label>
                          <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="18" />
                        </div>
                        <div className="flex-1">
                          <label className="block text-sm mb-1">Font Color</label>
                          <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" defaultValue="#000000" />
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <div className="flex-1">
                        <label className="block text-sm mb-1">Phone</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm mb-1">Fax Number</label>
                        <input type="text" className="w-full border border-gray-300 rounded px-3 py-2" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Document Information</h4>
                      <div className="flex items-center space-x-2">
                        <label className="text-sm">Reference Field</label>
                        <input type="text" className="flex-1 border border-gray-300 rounded px-3 py-2" />
                        <input type="checkbox" className="accent-blue-500" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Total Account Summary</h4>
                      {['Account Summary', 'Opening Amount', 'Invoice Amount', 'Amount Paid', 'Balance Due'].map((field) => (
                        <div key={field} className="flex items-center space-x-2 mb-2">
                          <label className="text-sm w-32">{field}</label>
                          <input type="text" className="flex-1 border border-gray-300 rounded px-3 py-2" />
                          <input type="checkbox" className="accent-blue-500" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedSidebarItem === 'table' && (
            <div className="p-4 text-[#5E5E5E]">
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => toggleDropdown('statementTable')}
                >
                  <span className="font-medium">Statement Table</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expandedDropdowns.statementTable ? 'rotate-180' : ''}`} />
                </div>
                {expandedDropdowns.statementTable && (
                  <div className="mt-2">
                    <div className="flex bg-gray-100 rounded">
                      <button 
                        className={`flex-1 py-2 px-4 rounded-l hover:cursor-pointer ${expandedDropdowns.tableLabels ? 'bg-white text-black rounded' : 'bg-[#D9D9D9]'}`}
                        onClick={() => setExpandedDropdowns(prev => ({ ...prev, tableLabels: true, tableLayout: false }))}
                      >
                        Labels
                      </button>
                      <button 
                        className={`flex-1 py-2 px-4 rounded-r hover:cursor-pointer ${expandedDropdowns.tableLayout ? 'bg-white text-black rounded' : 'bg-[#D9D9D9]'}`}
                        onClick={() => setExpandedDropdowns(prev => ({ ...prev, tableLabels: false, tableLayout: true }))}
                      >
                        Layout
                      </button>
                    </div>
                    
                    {/* Labels Section */}
                    {(expandedDropdowns.tableLabels !== false) && (
                      <div className="space-y-3 mt-4">
                        {['Date', 'Transaction Type', 'Transaction Details', 'Amount', 'Payments', 'Balance'].map((field) => (
                          <div key={field} className="flex items-center space-x-2">
                            <label className="text-sm w-32">{field}</label>
                            <input type="text" className="flex-1 border border-gray-300 rounded px-3 py-2"  />
                            <input type="checkbox" defaultChecked className='accent-blue-500' />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Layout Section */}
                    {expandedDropdowns.tableLayout && (
                      <div className="space-y-4 mt-4">
                        {/* Table Header */}
                        <div>
                          <h4 className="font-medium mb-3">Table Header</h4>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <label className="text-sm w-24">Font Size</label>
                              <input type="text" className="flex-1 border border-gray-300 rounded px-3 py-2" defaultValue="12" />
                            </div>
                            <div className="flex items-center space-x-2">
                              <label className="text-sm w-24">Background Color</label>
                              <div className="flex flex-1">
                                <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#000000" />
                                <div className="w-10 h-10 bg-black border border-gray-300 rounded-r"></div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <label className="text-sm w-24">Font Color</label>
                              <div className="flex flex-1">
                                <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#FFFFFF" />
                                <div className="w-10 h-10 bg-white border border-gray-300 rounded-r"></div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Statement Table Row */}
                        <div>
                          <h4 className="font-medium mb-3">Statement Table Row</h4>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-2">
                              <label className="text-sm w-24">Odd Row Color</label>
                              <div className="flex flex-1">
                                <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#FFFFFF" />
                                <div className="w-10 h-10 bg-white border border-gray-300 rounded-r"></div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <label className="text-sm w-24">Even Row Color</label>
                              <div className="flex flex-1">
                                <input type="text" className="flex-1 border border-gray-300 rounded-l px-3 py-2" defaultValue="#F3F4F6" />
                                <div className="w-10 h-10 bg-gray-100 border border-gray-300 rounded-r"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedSidebarItem === 'other-details' && (
            <div className="p-4 text-[#5E5E5E]">
              <div className="mb-4">
                <div 
                  className="flex items-center justify-between cursor-pointer p-2 border border-gray-300 rounded"
                  onClick={() => setShowAnnexureModal(true)}
                >
                  <span className="font-medium">Annexure</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Area - Shows the actual statement */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          {renderStatementContent()}
        </div>

        {/* Annexure Modal */}
        {showAnnexureModal && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-4/5 max-w-4xl h-4/5 flex flex-col">
              <div className="flex items-center justify-between p-4 bg-gray-100 rounded-t-lg">
                <h3 className="font-medium">Add Annexure Content</h3>
                <button onClick={() => setShowAnnexureModal(false)}>
                  <X className="w-5 h-5 hover:cursor-pointer" />
                </button>
              </div>
              <div className="flex-1 p-4">
                <div className="bg-gray-100 p-3 rounded mb-4 flex items-center space-x-2">
                  <button className="p-1 hover:bg-gray-200 rounded"><Bold className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-200 rounded"><Italic className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-200 rounded"><Underline className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-200 rounded"><Strikethrough className="w-4 h-4" /></button>
                  <div className="w-px h-6 bg-gray-300"></div>
                  <button className="p-1 hover:bg-gray-200 rounded">
                    <Type className="w-4 h-4" />
                  </button>
                  <div className="w-px h-6 bg-gray-300"></div>
                  <select className="border rounded px-2 py-1 text-sm">
                    <option>Font Size</option>
                    <option>12px</option>
                    <option>14px</option>
                    <option>16px</option>
                  </select>
                  <div className="w-px h-6 bg-gray-300"></div>
                  <button className="p-1 hover:bg-gray-200 rounded flex items-center">
                    <AlignLeft className="w-4 h-4 mr-1" />
                  </button>
                  <select className="border rounded px-2 py-1 text-sm">
                    <option>Align</option>
                    <option>Left</option>
                    <option>Center</option>
                    <option>Right</option>
                  </select>
                  <div className="w-px h-6 bg-gray-300"></div>
                  <button className="p-1 hover:bg-gray-200 rounded"><Link className="w-4 h-4" /></button>
                  <button className="p-1 hover:bg-gray-200 rounded"><Table className="w-4 h-4" /></button>
                  <div className="ml-auto flex items-center space-x-2">
                    <span className="text-sm">Insert Placeholders</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
                <div className="border border-gray-300 rounded h-64 bg-white p-3">
                  <textarea className="w-full h-full border-none outline-none resize-none" placeholder="Start typing..."></textarea>
                </div>
              </div>
              <div className="border-t border-gray-300 p-4 flex items-center justify-between">
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer">Save and Preview</button>
                  <button className="px-4 py-2 bg-gray-500 text-white rounded cursor-pointer" onClick={() => setShowAnnexureModal(false)}>Cancel</button>
                </div>
                <button className="text-red-500 hover:underline">Clear Content</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      {renderStatementContent()}
      
      {/* Change Template Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-end z-50">
          <div className="bg-white h-full w-96 shadow-lg overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Choose Template</h3>
              <button onClick={() => setShowTemplateModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Template"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="space-y-4 hover:cursor-pointer">
                {/* Template 1 */}
                <div className="border border-gray-300 rounded-lg p-4">
                  <div className="bg-gray-100 h-50 mb-3 rounded flex items-center justify-center">
                    <span className="text-gray-500">Template Preview</span>
                  </div>
                  <div className="bg-blue-100 p-2 rounded mb-2 flex items-center justify-center">
                    <Star className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="text-blue-700 text-sm">Selected</span>
                  </div>
                  <div className="bg-gray-200 p-2 rounded text-center">
                    <span className="text-gray-700 text-sm">Standard</span>
                  </div>
                </div>

                {/* Template 2 */}
                <div className="border border-gray-300 rounded-lg p-4">
                  <div className="bg-gray-100 h-50 mb-3 rounded flex items-center justify-center">
                    <span className="text-gray-500">Template Preview</span>
                  </div>
                  <div className="bg-blue-100 p-2 rounded mb-2 flex items-center justify-center">
                    <Star className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="text-blue-700 text-sm">Selected</span>
                  </div>
                  <div className="bg-gray-200 p-2 rounded text-center">
                    <span className="text-gray-700 text-sm">Standard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Confirmation Modal */}
      {showEditConfirmModal && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 border border-gray-300">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
              <div>
                <p className="text-gray-800 mb-4">
                  Editing this template will apply your changes to all the vendors that have this template associated. Do you want to proceed?
                </p>
                <div className="flex space-x-3">
                  <button
                    onClick={handleEditProceed}
                    className="px-4 py-2 bg-[#7991BB] text-white rounded hover:cursor-pointer hover:bg-[#5a6f9e] transition"
                  >
                    Proceed
                  </button>
                  <button
                    onClick={() => setShowEditConfirmModal(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 hover:cursor-pointer transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerStatement;