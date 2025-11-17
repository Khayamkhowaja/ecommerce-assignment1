
import React, { useState, useEffect } from 'react';
import type { MerchantInfo } from '../types';

interface PaymentSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (info: MerchantInfo) => void;
  currentMerchantInfo: MerchantInfo | null;
}

const XMarkIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

const PaymentSettingsModal: React.FC<PaymentSettingsModalProps> = ({ isOpen, onClose, onSave, currentMerchantInfo }) => {
  const [accountName, setAccountName] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [secretKey, setSecretKey] = useState('');

  useEffect(() => {
    if (currentMerchantInfo) {
      setAccountName(currentMerchantInfo.accountName);
      setApiKey(currentMerchantInfo.apiKey);
      setSecretKey(currentMerchantInfo.secretKey);
    } else {
      setAccountName('');
      setApiKey('');
      setSecretKey('');
    }
  }, [currentMerchantInfo, isOpen]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountName || !apiKey || !secretKey) {
      alert('Please fill in all fields.');
      return;
    }
    onSave({ accountName, apiKey, secretKey });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Merchant Payment Settings</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
            <XMarkIcon className="h-6 w-6 text-secondary"/>
          </button>
        </div>
        
        <form onSubmit={handleSave} className="p-6 space-y-4">
          <p className="text-sm text-secondary">
            This is a simulated payment gateway setup for your assignment. The data is not sent anywhere.
          </p>
          <div>
            <label htmlFor="accountName" className="block text-sm font-medium text-gray-700">Account Name</label>
            <input
              type="text"
              id="accountName"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="e.g., My University Store"
            />
          </div>
          <div>
            <label htmlFor="apiKey" className="block text-sm font-medium text-gray-700">API Key</label>
            <input
              type="text"
              id="apiKey"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="pk_test_xxxxxxxxxx"
            />
          </div>
          <div>
            <label htmlFor="secretKey" className="block text-sm font-medium text-gray-700">Secret Key</label>
            <input
              type="password"
              id="secretKey"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="sk_test_xxxxxxxxxx"
            />
          </div>

          <div className="pt-4 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-secondary py-2 px-4 rounded-md font-semibold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-primary text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentSettingsModal;
