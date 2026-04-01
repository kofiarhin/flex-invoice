import { useMutation } from '@tanstack/react-query';
import { generateInvoicePdf } from '../../services/invoiceService';

export const useGenerateInvoice = () => {
  return useMutation({
    mutationFn: generateInvoicePdf,
    onSuccess: ({ blob, invoiceNumber }) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice-${invoiceNumber || 'download'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
  });
};
