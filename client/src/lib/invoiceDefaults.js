export const createEmptyLineItem = () => ({
  id: crypto.randomUUID(),
  description: '',
  quantity: 1,
  price: 0,
});

export const defaultInvoice = {
  invoiceNumber: '',
  issueDate: new Date().toISOString().split('T')[0],
  dueDate: '',
  business: {
    name: '',
    address: '',
    email: '',
    phone: '',
  },
  client: {
    name: '',
    address: '',
    email: '',
    phone: '',
  },
  items: [createEmptyLineItem()],
  taxRate: 0,
  notes: '',
  terms: '',
  template: 'classic',
};
