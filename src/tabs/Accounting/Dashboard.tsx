import React, { useState } from 'react';
import { Plus, ChevronDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';

const Dashboard = () => {
  const [incomeExpenseView, setIncomeExpenseView] = useState('Accrual');
  
  // Sample data for the charts
  const monthlyData = [
    { month: 'Apr', income: 2500, expense: 1800 },
    { month: 'May', income: 3200, expense: 2100 },
    { month: 'Jun', income: 2800, expense: 2500 },
    { month: 'Jul', income: 4100, expense: 2800 },
    { month: 'Aug', income: 3600, expense: 3200 },
    { month: 'Sep', income: 4500, expense: 3000 },
    { month: 'Oct', income: 3900, expense: 3400 },
    { month: 'Nov', income: 5200, expense: 2900 },
    { month: 'Dec', income: 4800, expense: 3800 },
    { month: 'Jan', income: 3400, expense: 2600 },
    { month: 'Feb', income: 4200, expense: 3100 },
    { month: 'Mar', income: 3800, expense: 2700 }
  ];

  const cashFlowData = [
    { month: 'Apr 2024', amount: 15000 },
    { month: 'May 2024', amount: 18500 },
    { month: 'Jun 2024', amount: 22000 },
    { month: 'Jul 2024', amount: 19500 },
    { month: 'Aug 2024', amount: 25000 },
    { month: 'Sep 2024', amount: 28500 },
    { month: 'Oct 2024', amount: 32000 },
    { month: 'Nov 2024', amount: 35500 },
    { month: 'Dec 2024', amount: 31000 },
    { month: 'Jan 2025', amount: 28000 },
    { month: 'Feb 2025', amount: 33500 },
    { month: 'Mar 2025', amount: 37000 }
  ];

  return (
    <div className="min-h-screen">
      {/* Top Row - Receivables and Payables */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Total Receivables */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-lg font-medium text-gray-800 border-b border-dashed border-gray-400 pb-1">
              Total Receivables
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border border-black rounded-full flex items-center justify-center">
                <Plus className="w-2 h-2 text-black" />
              </div>
              <span className="text-sm">New</span>
            </div>
          </div>
          
          <p className="text-gray-500 text-sm mb-4">Total Unpaid Invoice ₹ 0.00</p>
          
          <div className="h-2 bg-gray-200 mb-4"></div>
          
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Current</p>
              <p className="text-lg font-medium">0.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Overdue</p>
              <p className="text-lg font-medium">₹ 0.00</p>
            </div>
          </div>
        </div>

        {/* Total Payables */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-lg font-medium text-gray-800 border-b border-dashed border-gray-400 pb-1">
              Total Payables
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border border-black rounded-full flex items-center justify-center">
                <Plus className="w-2 h-2 text-black" />
              </div>
              <span className="text-sm">New</span>
            </div>
          </div>
          
          <p className="text-gray-500 text-sm mb-4">Total Unpaid Bills ₹ 0.00</p>
          
          <div className="h-2 bg-gray-200 mb-4"></div>
          
          <div className="flex justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Current</p>
              <p className="text-lg font-medium">₹ 0.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Overdue</p>
              <p className="text-lg font-medium">₹ 0.00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row - Income/Expenses and Top Expenses */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Income and Expenses */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gray-100 p-4 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-800">Income and Expense</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">This Fiscal Year</span>
              <ChevronDown className="w-4 h-4 text-blue-500" />
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex justify-end mb-4">
              <div className="flex border border-gray-300 rounded">
                <button
                  onClick={() => setIncomeExpenseView('Accrual')}
                  className={`px-4 py-2 text-sm ${
                    incomeExpenseView === 'Accrual'
                      ? 'bg-gray-300 text-gray-500'
                      : 'bg-white text-gray-600'
                  }`}
                >
                  Accrual
                </button>
                <button
                  onClick={() => setIncomeExpenseView('Cash')}
                  className={`px-4 py-2 text-sm ${
                    incomeExpenseView === 'Cash'
                      ? 'bg-gray-300 text-gray-500'
                      : 'bg-white text-gray-600'
                  }`}
                >
                  Cash
                </button>
              </div>
            </div>
            
            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Line type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="expense" stroke="#FB2C36" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="border-t border-gray-300 pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-2 bg-green-500"></div>
                    <span className="text-sm text-gray-600">Income</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-2 bg-red-500"></div>
                    <span className="text-sm text-gray-600">Expense</span>
                  </div>
                  <div className="w-px h-8 bg-gray-300"></div>
                </div>
                
                <div className="flex gap-8">
                  <div>
                    <p className="text-sm text-green-600">Total Income</p>
                    <p className="font-medium text-gray-600">₹45,900</p>
                  </div>
                  <div>
                    <p className="text-sm text-red-600">Total Expenses</p>
                    <p className="font-medium text-gray-600">₹32,500</p>
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-gray-500 mt-2">
                * Income and expense values displayed are exclusive of taxes.
              </p>
            </div>
          </div>
        </div>

        {/* Top Expenses */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gray-100 p-4 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-800 border-b border-dashed border-gray-400 pb-1">
              Top Expenses
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">This Fiscal Year</span>
              <ChevronDown className="w-4 h-4 text-blue-500" />
            </div>
          </div>
          
          <div className="p-6 h-64 flex items-center justify-center">
            <p className="text-gray-500 text-center">No Expense recorded for this fiscal year</p>
          </div>
        </div>
      </div>

      {/* Bottom Row - Cash Flow */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-gray-100 p-4 flex justify-between items-center">
          <h2 className="text-lg font-medium text-gray-800 border-b border-dashed border-gray-400 pb-1">
            Cash Flow
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">This Fiscal Year</span>
            <ChevronDown className="w-4 h-4 text-blue-500" />
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex gap-8">
            <div className="flex-1">
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={cashFlowData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Line type="monotone" dataKey="amount" stroke="#3B82F6" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="w-48 space-y-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Cash as on 01/04/2025</p>
                <p className="text-xl font-medium">₹37,000</p>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-green-500 text-center">Incoming</p>
                <p className="text-lg font-medium">₹42,500 <span>+</span></p>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-red-500 text-center">Outgoing</p>
                <p className="text-lg font-medium">₹28,300 <span>-</span></p>
              </div>
              
              <div className="pt-2 border-t text-right">
                <p className="text-sm text-blue-500">Cash as on 31/03/2026</p>
                <div className="flex items-center justify-end gap-2">
                  <span className="text-xl font-medium ">₹51,200</span>
                  <span className="">=</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;