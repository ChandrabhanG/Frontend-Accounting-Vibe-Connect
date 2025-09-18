import { useState } from 'react';
import Tabs from '../components/Tabs';

// SALES
import Customers from '../tabs/Accounting/Sales/Customers';
import Quotes from '../tabs/Accounting/Sales/Quotes';
import SalesOrder from '../tabs/Accounting/Sales/SalesOrder';
import DeliveryChallans from '../tabs/Accounting/Sales/DeliveryChallans';
import Invoices from '../tabs/Accounting/Sales/Invoices';
import PaymentReceived from '../tabs/Accounting/Sales/PaymentReceived';
import PaymentInvoices from '../tabs/Accounting/Sales/PaymentInvoices';
import CreditNotes from '../tabs/Accounting/Sales/CreditNotes';

// PURCHASES
import Vendors from '../tabs/Accounting/Purchases/Vendors';
import Expenses from '../tabs/Accounting/Purchases/Expenses';
import RecurringExpenses from '../tabs/Accounting/Purchases/RecurringExpenses';
import PurchaseOrders from '../tabs/Accounting/Purchases/PurchaseOrders';
import Bills from '../tabs/Accounting/Purchases/Bills';
import PaymentsMade from '../tabs/Accounting/Purchases/PaymentsMade';
import RecurringBills from '../tabs/Accounting/Purchases/RecurringBills';
import VendorCredits from '../tabs/Accounting/Purchases/VendorCredits';

// ACCOUNTANT
import ManualJournal from '../tabs/Accounting/Accountant/ManualJournal';
import BulkUpdate from '../tabs/Accounting/Accountant/BulkUpdate';
import CurrencyAdjustments from '../tabs/Accounting/Accountant/CurrencyAdjustments';
import ChartOfAccounts from '../tabs/Accounting/Accountant/ChartOfAccounts';
import Budgets from '../tabs/Accounting/Accountant/Budgets';
import TransactionLocking from '../tabs/Accounting/Accountant/TransactionLocking';

// SOCIETY
import MasterSetup from '../tabs/Accounting/Society/MasterSetup';
import MemberManagement from '../tabs/Accounting/Society/MemberManagement';
import MaintenanceManagement from '../tabs/Accounting/Society/MaintenanceManagement';
import SocietyBudgeting from '../tabs/Accounting/Society/Budgeting';
import ReportsAndAnalytics from '../tabs/Accounting/Society/ReportsAndAnalytics';
import Reporting from '../tabs/Accounting/Reporting';
import Dashboard from '../tabs/Accounting/Dashboard';

//Reporting
// import ReportingPage from '../tabs/Accounting/Reporting/ReportingPage';

const Accounting = () => {
  const [activeMainTab, setActiveMainTab] = useState<string>('Dashboard');
  const [activeSubTab, setActiveSubTab] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const mainTabs = ['Dashboard', 'Sales', 'Purchases', 'Accountant', 'Society', 'Reporting'];

  const subTabsMap: Record<string, string[] | null> = {
    Dashboard: null,
    Sales: [
      'Customers', 'Quotes', 'SalesOrder', 'DeliveryChallans', 'Invoices',
      'PaymentReceived', 'PaymentInvoices', 'CreditNotes'
    ],
    Purchases: [
      'Vendors', 'Expenses', 'RecurringExpenses', 'PurchaseOrders', 'Bills',
      'PaymentsMade', 'RecurringBills', 'VendorCredits'
    ],
    Accountant: [
      'ManualJournal', 'BulkUpdate', 'CurrencyAdjustments', 'ChartOfAccounts',
      'Budgets', 'TransactionLocking'
    ],
    Society: [
      'MasterSetup', 'MemberManagement', 'MaintenanceManagement',
      'SocietyBudgeting', 'ReportsAndAnalytics'
    ],
    Reporting: null,
  };

  const prettyTabLabels: Record<string, string> = {
    Customers: 'Customers',
    Quotes: 'Quotes',
    SalesOrder: 'Sales Orders',
    DeliveryChallans: 'Delivery Challans',
    Invoices: 'Invoices',
    PaymentReceived: 'Payment Received',
    PaymentInvoices: 'Payment Invoices',
    CreditNotes: 'Credit Notes',
    Vendors: 'Vendors',
    Expenses: 'Expenses',
    RecurringExpenses: 'Recurring Expenses',
    PurchaseOrders: 'Purchase Orders',
    Bills: 'Bills',
    PaymentsMade: 'Payments Made',
    RecurringBills: 'Recurring Bills',
    VendorCredits: 'Vendor Credits',
    ManualJournal: 'Manual Journal',
    BulkUpdate: 'Bulk Update',
    CurrencyAdjustments: 'Currency Adjustments',
    ChartOfAccounts: 'Chart Of Accounts',
    Budgets: 'Budgets',
    TransactionLocking: 'Transaction Locking',
    MasterSetup: 'Master Setup',
    MemberManagement: 'Member Management',
    MaintenanceManagement: 'Maintenance Management',
    SocietyBudgeting: 'Budgeting',
    ReportsAndAnalytics: 'Reports & Analytics'
  };

  const renderSubTabComponent = (tab: string | null) => {
    if (!tab) return <div className="p-4">No sub tab selected</div>;

    switch (tab) {
      // Sales
      case 'Customers':
        return <Customers />;
      case 'Quotes':
        return <Quotes />;
      case 'SalesOrder':
        return <SalesOrder />;
      case 'DeliveryChallans':
        return <DeliveryChallans />;
      case 'Invoices':
        return <Invoices />;
      case 'PaymentReceived':
        return <PaymentReceived />;
      case 'PaymentInvoices':
        return <PaymentInvoices />;
      case 'CreditNotes':
        return <CreditNotes />;

      // Purchases
      case 'Vendors':
        return <Vendors />;
      case 'Expenses':
        return <Expenses />;
      case 'RecurringExpenses':
        return <RecurringExpenses />;
      case 'PurchaseOrders':
        return <PurchaseOrders />;
      case 'Bills':
        return <Bills />;
      case 'PaymentsMade':
        return <PaymentsMade />;
      case 'RecurringBills':
        return <RecurringBills />;
      case 'VendorCredits':
        return <VendorCredits />;

      // Accountant
      case 'ManualJournal':
        return <ManualJournal />;
      case 'BulkUpdate':
        return <BulkUpdate />;
      case 'CurrencyAdjustments':
        return <CurrencyAdjustments />;
      case 'ChartOfAccounts':
        return <ChartOfAccounts />;
      case 'Budgets':
        return <Budgets />;
      case 'TransactionLocking':
        return <TransactionLocking />;

      // Society
      case 'MasterSetup':
        return <MasterSetup />;
      case 'MemberManagement':
        return <MemberManagement />;
      case 'MaintenanceManagement':
        return <MaintenanceManagement />;
      case 'SocietyBudgeting':
        return <SocietyBudgeting />;
      case 'ReportsAndAnalytics':
        return <ReportsAndAnalytics />;

        // Reporting
        case 'Reporting':
            return <Reporting/>

        //Dashboard
        case 'Dashboard':
            return <Dashboard />

      default:
        return <div>No content available for {tab}</div>;
    }
  };

  return (
    <div className={`flex flex-col gap-0 w-full ${isModalOpen ? 'blur-sm' : ''}`}>
      {/* Main Tabs */}
      <Tabs
        tabs={mainTabs.map(label => ({ label, key: label }))}
        activeTab={activeMainTab}
        onTabChange={(tab) => {
          setActiveMainTab(tab as string);
          const subTabs = subTabsMap[tab as string];
          setActiveSubTab(subTabs ? subTabs[0] : null);
        }}
        orientation="horizontal"
      />

      {/* Sub Tabs */}
      <div className='-mt-6'>
        {subTabsMap[activeMainTab] ? (
  <div className="-mt-6">
    <Tabs
      tabs={subTabsMap[activeMainTab]!.map(label => ({
        label: <span dangerouslySetInnerHTML={{ __html: prettyTabLabels[label] || label }} />,
        key: label
      }))}
      activeTab={activeSubTab!}
      onTabChange={(tab) => setActiveSubTab(tab as string)}
      renderContent={renderSubTabComponent}
      orientation="horizontal"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
    />
  </div>
) : (
  <div className="p-4">
    {renderSubTabComponent(activeMainTab)}
  </div>
)}
      </div>

      
    </div>
  );
};

export default Accounting;
