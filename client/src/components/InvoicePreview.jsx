function InvoicePreview({ invoice, totals }) {
  const isModern = invoice.template === 'modern';

  return (
    <div className="sticky top-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h2>
      <div
        className={`bg-white rounded-lg shadow-lg border overflow-hidden ${
          isModern ? 'border-gray-800' : 'border-gray-200'
        }`}
      >
        {/* Header */}
        <div
          className={`p-6 ${
            isModern
              ? 'bg-gray-900 text-white'
              : 'border-b border-gray-200'
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className={`text-xl font-bold ${isModern ? 'text-white' : 'text-gray-900'}`}>
                INVOICE
              </h3>
              <p className={`text-sm ${isModern ? 'text-gray-300' : 'text-gray-500'}`}>
                #{invoice.invoiceNumber || '—'}
              </p>
            </div>
            <div className={`text-right text-sm ${isModern ? 'text-gray-300' : 'text-gray-500'}`}>
              <p>Issued: {invoice.issueDate || '—'}</p>
              <p>Due: {invoice.dueDate || '—'}</p>
            </div>
          </div>
        </div>

        {/* Parties */}
        <div className="p-6 grid grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase mb-1">From</p>
            <p className="text-sm font-medium text-gray-900">
              {invoice.business.name || '—'}
            </p>
            <p className="text-xs text-gray-500 whitespace-pre-line">
              {invoice.business.address || '—'}
            </p>
            {invoice.business.email && (
              <p className="text-xs text-gray-500">{invoice.business.email}</p>
            )}
            {invoice.business.phone && (
              <p className="text-xs text-gray-500">{invoice.business.phone}</p>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase mb-1">To</p>
            <p className="text-sm font-medium text-gray-900">
              {invoice.client.name || '—'}
            </p>
            <p className="text-xs text-gray-500 whitespace-pre-line">
              {invoice.client.address || '—'}
            </p>
            {invoice.client.email && (
              <p className="text-xs text-gray-500">{invoice.client.email}</p>
            )}
            {invoice.client.phone && (
              <p className="text-xs text-gray-500">{invoice.client.phone}</p>
            )}
          </div>
        </div>

        {/* Items Table */}
        <div className="px-6">
          <table className="w-full text-sm">
            <thead>
              <tr className={`border-b ${isModern ? 'border-gray-800' : 'border-gray-200'}`}>
                <th className="text-left py-2 text-xs font-semibold text-gray-500 uppercase">
                  Description
                </th>
                <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase w-16">
                  Qty
                </th>
                <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase w-20">
                  Price
                </th>
                <th className="text-right py-2 text-xs font-semibold text-gray-500 uppercase w-24">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item) => {
                const amount =
                  (Number(item.quantity) || 0) * (Number(item.price) || 0);
                return (
                  <tr key={item.id} className="border-b border-gray-100">
                    <td className="py-2 text-gray-700">
                      {item.description || '—'}
                    </td>
                    <td className="py-2 text-right text-gray-600">
                      {item.quantity}
                    </td>
                    <td className="py-2 text-right text-gray-600">
                      ${Number(item.price).toFixed(2)}
                    </td>
                    <td className="py-2 text-right font-medium text-gray-700">
                      ${amount.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="p-6 flex justify-end">
          <div className="w-48 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-700">${totals.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tax ({totals.taxRate}%)</span>
              <span className="text-gray-700">${totals.taxAmount.toFixed(2)}</span>
            </div>
            <div
              className={`flex justify-between pt-1 border-t font-bold ${
                isModern
                  ? 'border-gray-800 text-gray-900'
                  : 'border-gray-200 text-gray-900'
              }`}
            >
              <span>Total</span>
              <span>${totals.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes / Terms */}
        {(invoice.notes || invoice.terms) && (
          <div className="px-6 pb-6 grid grid-cols-2 gap-4 text-xs text-gray-500">
            {invoice.notes && (
              <div>
                <p className="font-semibold text-gray-400 uppercase mb-1">Notes</p>
                <p className="whitespace-pre-line">{invoice.notes}</p>
              </div>
            )}
            {invoice.terms && (
              <div>
                <p className="font-semibold text-gray-400 uppercase mb-1">Terms</p>
                <p className="whitespace-pre-line">{invoice.terms}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default InvoicePreview;
