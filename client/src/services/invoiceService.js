import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

export const generateInvoicePdf = async (invoiceData) => {
  const payload = {
    ...invoiceData,
    taxRate: Number(invoiceData.taxRate) || 0,
    items: invoiceData.items.map(({ id, ...item }) => ({
      ...item,
      quantity: Number(item.quantity) || 0,
      price: Number(item.price) || 0,
    })),
  };

  try {
    const response = await api.post("/invoice/generate", payload, {
      responseType: "blob",
    });

    if (response.data.type === "application/json") {
      const text = await response.data.text();
      const error = JSON.parse(text);
      throw new Error(error.message || "Failed to generate invoice");
    }

    return {
      blob: response.data,
      invoiceNumber: invoiceData.invoiceNumber,
    };
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Failed to generate invoice";

    throw new Error(message);
  }
};
