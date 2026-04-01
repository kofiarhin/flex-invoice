function DownloadInvoiceButton({ onClick, isLoading }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className="px-6 py-2.5 bg-green-600 text-white font-medium text-sm rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {isLoading ? 'Generating...' : 'Download PDF'}
    </button>
  );
}

export default DownloadInvoiceButton;
