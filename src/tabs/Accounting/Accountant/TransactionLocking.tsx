import React, { useState } from "react";
import { FiLock, FiUnlock, FiEdit2 } from "react-icons/fi";

interface LockInfo {
  locked: boolean;
  lockDate?: string;
  reason?: string;
}

const TransactionLocking = () => {
  const [modules, setModules] = useState<Record<string, LockInfo>>({
    Sales: { locked: false },
    Purchases: { locked: false },
    Banking: { locked: false },
    Accountant: { locked: false },
  });

  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [lockDate, setLockDate] = useState("");
  const [reason, setReason] = useState("");

  const handleLock = () => {
    if (selectedModule) {
      setModules({
        ...modules,
        [selectedModule]: { locked: true, lockDate, reason },
      });
      setSelectedModule(null);
      setLockDate("");
      setReason("");
    }
  };

  const handleUnlock = (module: string) => {
    setModules({ ...modules, [module]: { locked: false } });
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-2">Transaction Locking</h2>
      <p className="text-gray-600 mb-4 text-sm">
        Transaction locking prevents you and your users from making any changes
        to transactions that might affect your accounts. Once transactions are
        locked, users cannot edit, modify, or delete any transactions that were
        recorded before the specified date in this module.
      </p>

      <div className="space-y-4">
        {Object.keys(modules).map((module) => (
          <div
            key={module}
            className="border rounded-lg p-4 flex justify-between items-center bg-white shadow-sm"
          >
            {/* Left: Icon + Info */}
            <div className="flex items-center gap-3">
              {modules[module].locked ? (
                <FiLock className="text-red-600" size={20} />
              ) : (
                <FiUnlock className="text-blue-400" size={20} />
              )}

              <div>
                <h3 className="font-medium text-gray-900">{module}</h3>
                {!modules[module].locked ? (
                  <p className="text-gray-500 text-sm">
                    You have not locked the transactions in this module.
                  </p>
                ) : (
                  <div className="text-sm text-gray-700">
                    <p>
                      Transactions created before{" "}
                      <span className="font-semibold">
                        {modules[module].lockDate}
                      </span>{" "}
                      have been locked.
                    </p>
                    <p className="mt-1">
                      Reason:{" "}
                      <span className="font-mono text-blue-600">
                        {modules[module].reason}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Action Buttons with Icons */}
            {!modules[module].locked ? (
              <button
                onClick={() => setSelectedModule(module)}
                className="flex items-center gap-1 text-blue-600 font-medium hover:underline"
              >
                <FiLock size={16} /> Lock
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={() => handleUnlock(module)}
                  className="flex items-center gap-1 text-blue-600 font-medium hover:underline"
                >
                  <FiUnlock size={16} /> Unlock
                </button>
                <button
                  onClick={() => setSelectedModule(module)}
                  className="flex items-center gap-1 text-blue-600 font-medium hover:underline"
                >
                  <FiEdit2 size={16} /> Edit
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedModule && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Lock - {selectedModule}</h3>
              <button
                onClick={() => setSelectedModule(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✖
              </button>
            </div>

            <label className="block text-sm font-medium mb-1">Lock Date</label>
            <input
              type="date"
              value={lockDate}
              onChange={(e) => setLockDate(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-3"
            />

            <label className="block text-sm font-medium mb-1">
              Reason <span className="text-red-500">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
              rows={3}
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedModule(null)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleLock}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-1"
              >
                <FiLock size={16} /> Lock
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionLocking;
