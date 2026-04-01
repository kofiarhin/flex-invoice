function TotalsSummary({ totals }) {
  return (
    <div className="text-sm text-right space-y-1">
      <div className="flex justify-end gap-4">
        <span className="text-gray-500">Subtotal:</span>
        <span className="font-medium text-gray-700 w-28">${totals.subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-end gap-4">
        <span className="text-gray-500">Tax ({totals.taxRate}%):</span>
        <span className="font-medium text-gray-700 w-28">${totals.taxAmount.toFixed(2)}</span>
      </div>
      <div className="flex justify-end gap-4 border-t border-gray-200 pt-1">
        <span className="text-gray-900 font-semibold">Total:</span>
        <span className="font-bold text-gray-900 w-28">${totals.total.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default TotalsSummary;
