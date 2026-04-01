import { createEmptyLineItem } from '../lib/invoiceDefaults';

function LineItemsEditor({ items, onChange, errors }) {
  const updateItem = (index, field, value) => {
    const updated = items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updated);
  };

  const addItem = () => {
    onChange([...items, createEmptyLineItem()]);
  };

  const removeItem = (index) => {
    if (items.length <= 1) return;
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <section className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Line Items</h2>

      {/* Header */}
      <div className="hidden sm:grid sm:grid-cols-12 gap-2 text-xs font-medium text-gray-500 uppercase mb-2 px-1">
        <div className="col-span-5">Description</div>
        <div className="col-span-2">Qty</div>
        <div className="col-span-2">Price</div>
        <div className="col-span-2 text-right">Amount</div>
        <div className="col-span-1" />
      </div>

      {/* Items */}
      <div className="space-y-2">
        {items.map((item, index) => {
          const itemError = errors?.[index];
          const amount = (Number(item.quantity) || 0) * (Number(item.price) || 0);

          return (
            <div key={item.id} className="grid grid-cols-12 gap-2 items-start">
              <div className="col-span-12 sm:col-span-5">
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateItem(index, 'description', e.target.value)}
                  placeholder="Item description"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {itemError?.description && (
                  <p className="text-red-500 text-xs mt-1">{itemError.description}</p>
                )}
              </div>
              <div className="col-span-4 sm:col-span-2">
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {itemError?.quantity && (
                  <p className="text-red-500 text-xs mt-1">{itemError.quantity}</p>
                )}
              </div>
              <div className="col-span-4 sm:col-span-2">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.price}
                  onChange={(e) => updateItem(index, 'price', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                {itemError?.price && (
                  <p className="text-red-500 text-xs mt-1">{itemError.price}</p>
                )}
              </div>
              <div className="col-span-3 sm:col-span-2 flex items-center justify-end text-sm font-medium text-gray-700 h-10">
                ${amount.toFixed(2)}
              </div>
              <div className="col-span-1 flex items-center justify-center h-10">
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  disabled={items.length <= 1}
                  className="text-red-400 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed text-lg leading-none"
                  title="Remove item"
                >
                  &times;
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={addItem}
        className="mt-4 text-sm text-blue-600 hover:text-blue-800 font-medium"
      >
        + Add Item
      </button>
    </section>
  );
}

export default LineItemsEditor;
