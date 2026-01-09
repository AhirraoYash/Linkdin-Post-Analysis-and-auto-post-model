
import React, { useState, useEffect } from 'react';

const FormField: React.FC<{ label: string; id: string; type: string; placeholder: string; }> = ({ label, id, type, placeholder }) => (
  <div className="space-y-2">
    <label htmlFor={id} className="text-sm font-medium text-text-secondary">{label}</label>
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      className="w-full bg-background border border-border rounded-lg px-4 py-2 text-text-primary focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
    />
  </div>
);

export const Settings: React.FC = () => {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
          <p className="text-text-secondary mt-1">Manage your account and API integrations.</p>
        </div>

        <form onSubmit={handleSave} className="bg-surface p-8 rounded-lg border border-border space-y-6">
          <FormField label="LinkedIn Username" id="linkedin-username" type="text" placeholder="your.name@example.com" />
          <FormField label="LinkedIn Password" id="linkedin-password" type="password" placeholder="••••••••" />
          <FormField label="OpenAI API Key" id="openai-api-key" type="password" placeholder="sk-..." />

          <div className="pt-4">
            <button
              type="submit"
              className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Toast Notification */}
      <div
        className={`fixed bottom-5 right-5 bg-green-500 text-white py-3 px-5 rounded-lg shadow-lg transition-transform duration-300 ease-out ${
          showToast ? 'transform translate-y-0 opacity-100' : 'transform translate-y-10 opacity-0'
        }`}
      >
        <p className="font-semibold">✅ Saved!</p>
        <p className="text-sm">Your settings have been updated.</p>
      </div>
    </div>
  );
};
