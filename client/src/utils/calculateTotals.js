export const calculateTotals = (items, taxRate = 0) => {
  const subtotal = items.reduce((sum, item) => {
    return sum + (Number(item.quantity) || 0) * (Number(item.price) || 0);
  }, 0);

  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  return {
    subtotal: round(subtotal),
    taxRate,
    taxAmount: round(taxAmount),
    total: round(total),
  };
};

const round = (num) => Math.round(num * 100) / 100;
