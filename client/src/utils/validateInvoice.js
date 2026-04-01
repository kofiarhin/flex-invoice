export const validateInvoice = (invoice) => {
  const errors = {};

  if (!invoice.invoiceNumber.trim()) {
    errors.invoiceNumber = 'Invoice number is required';
  }
  if (!invoice.issueDate) {
    errors.issueDate = 'Issue date is required';
  }
  if (!invoice.dueDate) {
    errors.dueDate = 'Due date is required';
  }
  if (!invoice.business.name.trim()) {
    errors.businessName = 'Business name is required';
  }
  if (!invoice.business.address.trim()) {
    errors.businessAddress = 'Business address is required';
  }
  if (!invoice.client.name.trim()) {
    errors.clientName = 'Client name is required';
  }
  if (!invoice.client.address.trim()) {
    errors.clientAddress = 'Client address is required';
  }

  if (!invoice.items || invoice.items.length === 0) {
    errors.items = 'At least one line item is required';
  } else {
    const itemErrors = invoice.items.map((item) => {
      const e = {};
      if (!item.description.trim()) e.description = 'Description is required';
      if (!item.quantity || item.quantity <= 0) e.quantity = 'Must be > 0';
      if (item.price < 0) e.price = 'Must be >= 0';
      return Object.keys(e).length > 0 ? e : null;
    });
    if (itemErrors.some(Boolean)) {
      errors.itemErrors = itemErrors;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};
