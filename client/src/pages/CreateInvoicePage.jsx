import { useState, useMemo, useRef } from 'react';
import { defaultInvoice } from '../lib/invoiceDefaults';
import { calculateTotals } from '../utils/calculateTotals';
import { validateInvoice } from '../utils/validateInvoice';
import { useGenerateInvoice } from '../hooks/mutations/useGenerateInvoice';
import InvoiceForm from '../components/InvoiceForm';
import InvoicePreview from '../components/InvoicePreview';

function CreateInvoicePage() {
  const [invoice, setInvoice] = useState(defaultInvoice);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);
  const generateMutation = useGenerateInvoice();

  const totals = useMemo(
    () => calculateTotals(invoice.items, Number(invoice.taxRate) || 0),
    [invoice.items, invoice.taxRate]
  );

  const handleChange = (field, value) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  const handleNestedChange = (section, field, value) => {
    setInvoice((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const handleSubmit = () => {
    const { valid, errors: validationErrors } = validateInvoice(invoice);
    setErrors(validationErrors);
    if (!valid) {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    generateMutation.mutate(invoice);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">FlexInvoice</h1>
        <p className="text-sm text-gray-500">Create and download professional invoices</p>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div ref={formRef}>
          {generateMutation.isError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
              {generateMutation.error?.message || 'Failed to generate PDF. Please try again.'}
            </div>
          )}
          <InvoiceForm
            invoice={invoice}
            errors={errors}
            totals={totals}
            onChange={handleChange}
            onNestedChange={handleNestedChange}
            onSubmit={handleSubmit}
            isLoading={generateMutation.isPending}
          />
        </div>
        <InvoicePreview invoice={invoice} totals={totals} />
      </main>
    </div>
  );
}

export default CreateInvoicePage;
