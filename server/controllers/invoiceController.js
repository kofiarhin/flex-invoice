import { buildPdf } from '../utils/pdf/pdfBuilder.js';
import { calculateTotals } from '../utils/calculateTotals.js';

export const generateInvoice = async (req, res, next) => {
  try {
    const invoiceData = req.body;
    const totals = calculateTotals(invoiceData.items, invoiceData.taxRate);
    const template = invoiceData.template || 'classic';

    const pdfBytes = await buildPdf({ ...invoiceData, totals }, template);

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="invoice-${invoiceData.invoiceNumber}.pdf"`,
      'Content-Length': pdfBytes.length,
    });

    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    next(err);
  }
};
