import React from "react";
import { ChevronDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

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

interface CustomerOverviewProps {
  customer: Customer;
}

const CustomerOverview: React.FC<CustomerOverviewProps> = ({ customer }) => {
  // Dummy data for the income chart
  const incomeData = [
    { month: 'Aug 2024', income: 45000 },
    { month: 'Sep 2024', income: 52000 },
    { month: 'Oct 2024', income: 38000 },
    { month: 'Nov 2024', income: 61000 },
    { month: 'Dec 2024', income: 48000 },
    { month: 'Jan 2025', income: 55000 },
  ];

  const totalIncome = incomeData.reduce((sum, item) => sum + item.income, 0);

  // Dummy receivables data
  const receivablesData = [
    { currency: 'INR', outstanding: '₹1,25,000', credits: '₹15,000' },
    { currency: 'USD', outstanding: '$2,500', credits: '$500' },
  ];

  return (
    <div className="space-y-4">
      {/* Payment Due Period Section */}
      <div className="space-y-2">
        <p className="text-sm text-gray-500">Payment Due Period</p>
        <p className="text-lg font-medium text-black">Due on Receipt</p>
      </div>

      {/* Receivables Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-black">Receivables</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Currency</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Outstanding Receivables</th>
                <th className="px-4 py-3 text-center text-sm font-medium text-gray-700">Unused Credits</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {receivablesData.map((item, index) => (
                <tr key={index} className="">
                  <td className="px-4 py-3 text-sm text-gray-900 text-left">{item.currency}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-center">{item.outstanding}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 text-center">{item.credits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enter Opening Balance Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-blue-900">Enter Opening Balance</h3>
        
        {/* Income Chart Container */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Chart Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h4 className="text-lg font-semibold text-black mb-1">Income</h4>
              <p className="text-sm text-gray-600">This chart is displayed in the organization's base currency.</p>
            </div>
            
            {/* Dropdown Controls */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <button className="flex items-center px-3 py-2 text-sm bg-blue-500 text-white rounded border border-blue-500 hover:bg-blue-600">
                    Last 6 months
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </button>
                </div>
                
                <div className="w-px h-6 bg-gray-300"></div>
                
                <div className="relative">
                  <button className="flex items-center px-3 py-2 text-sm bg-blue-500 text-white rounded border border-blue-500 hover:bg-blue-600">
                    Accrual
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Line Chart */}
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={incomeData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 20,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  stroke="#666"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  stroke="#666"
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`}
                />
                <Tooltip 
                  formatter={(value) => [`₹${value.toLocaleString()}`, 'Income']}
                  labelStyle={{ color: '#333' }}
                  contentStyle={{ 
                    backgroundColor: '#fff',
                    border: '1px solid #ccc',
                    borderRadius: '4px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, fill: '#1d4ed8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Total Income */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-900">
              Total Income (Last 6 Months) - ₹{totalIncome.toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerOverview;