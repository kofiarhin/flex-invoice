import PartyDetailsSection from './PartyDetailsSection';
import LineItemsEditor from './LineItemsEditor';
import TemplateSelector from './TemplateSelector';
import TotalsSummary from './TotalsSummary';
import DownloadInvoiceButton from './DownloadInvoiceButton';

function InvoiceForm({
  invoice,
  errors,
  totals,
  onChange,
  onNestedChange,
  onSubmit,
  isLoading,
}) {
  return (
    <div className="space-y-6">
      {/* Invoice Details */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Invoice Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Invoice Number
            </label>
            <input
              type="text"
              value={invoice.invoiceNumber}
              onChange={(e) => onChange('invoiceNumber', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="INV-001"
            />
            {errors.invoiceNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.invoiceNumber}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Issue Date
            </label>
            <input
              type="date"
              value={invoice.issueDate}
              onChange={(e) => onChange('issueDate', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.issueDate && (
              <p className="text-red-500 text-xs mt-1">{errors.issueDate}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Due Date
            </label>
            <input
              type="date"
              value={invoice.dueDate}
              onChange={(e) => onChange('dueDate', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.dueDate && (
              <p className="text-red-500 text-xs mt-1">{errors.dueDate}</p>
            )}
          </div>
        </div>
      </section>

      {/* Business & Client */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <PartyDetailsSection
          title="From (Your Business)"
          party={invoice.business}
          onChange={(field, value) => onNestedChange('business', field, value)}
          errors={{
            name: errors.businessName,
            address: errors.businessAddress,
          }}
        />
        <PartyDetailsSection
          title="To (Client)"
          party={invoice.client}
          onChange={(field, value) => onNestedChange('client', field, value)}
          errors={{
            name: errors.clientName,
            address: errors.clientAddress,
          }}
        />
      </div>

      {/* Line Items */}
      <LineItemsEditor
        items={invoice.items}
        onChange={(items) => onChange('items', items)}
        errors={errors.itemErrors}
      />

      {/* Tax & Totals */}
      <section className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="sm:w-32">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tax Rate (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={invoice.taxRate}
              onChange={(e) => onChange('taxRate', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex-1">
            <TotalsSummary totals={totals} />
          </div>
        </div>
      </section>

      {/* Notes & Terms */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Info</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={invoice.notes}
              onChange={(e) => onChange('notes', e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Thank you for your business!"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Terms</label>
            <textarea
              value={invoice.terms}
              onChange={(e) => onChange('terms', e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Payment due within 30 days"
            />
          </div>
        </div>
      </section>

      {/* Template & Download */}
      <section className="bg-white rounded-lg shadow p-6 flex flex-col sm:flex-row items-center gap-4">
        <TemplateSelector
          value={invoice.template}
          onChange={(value) => onChange('template', value)}
        />
        <DownloadInvoiceButton onClick={onSubmit} isLoading={isLoading} />
      </section>
    </div>
  );
}

export default InvoiceForm;
