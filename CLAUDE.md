# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Project Does

FlexInvoice is a single-page invoice generator. The user fills out a form, sees a live preview, picks a template, and downloads a PDF. There is no database — the backend is stateless and generates PDFs on demand using `pdf-lib`.

## Commands

```bash
# Run both client and server in parallel
npm run dev

# Run server only (with --watch)
npm run dev:server

# Run client only (Vite dev server)
npm run dev:client

# Lint client code
cd client && npm run lint

# Build client for production
cd client && npm run build
```

The client Vite dev server proxies `/api` to the Express server. See `client/vite.config.js` for proxy config if it exists, otherwise the axios base URL is `/api` and Vite handles the proxy.

## Architecture

### Request Flow

1. User fills form in `CreateInvoicePage` → state held locally with `useState`
2. On submit, `validateInvoice` (client-side) runs; errors surface inline
3. `useGenerateInvoice` mutation calls `invoiceService.generateInvoicePdf`
4. Service POSTs to `POST /api/invoice/generate` with `responseType: 'blob'`
5. Express validates via `server/middleware/validateInvoice.js` (express-validator), then calls `invoiceController`
6. Controller calls `calculateTotals`, picks a template, calls `buildPdf`, streams back a PDF binary
7. Client creates a temporary object URL and auto-downloads the file

### PDF Templates

Templates live in `server/utils/pdf/templates/`. Each is an async function `(invoiceData) => Uint8Array` using `pdf-lib`. To add a template:
- Create `server/utils/pdf/templates/<name>.js` exporting a named function
- Register it in the `templates` map in `server/utils/pdf/pdfBuilder.js`
- Add the template name as an option in the frontend `TemplateSelector` component

### Key Data Shape

The invoice object passed from client to server:

```js
{
  invoiceNumber, issueDate, dueDate,
  business: { name, address, email, phone },
  client:   { name, address, email, phone },
  items: [{ description, quantity, price }],   // id stripped before sending
  taxRate,  // number
  notes, terms,
  template  // 'classic' | 'modern'
}
```

`calculateTotals` (duplicated in both `client/src/utils/` and `server/utils/`) computes `{ subtotal, taxRate, taxAmount, total }`. Keep both in sync if changing the logic.

### Where Things Live

| Concern | Location |
|---|---|
| Invoice form state & submit | `client/src/pages/CreateInvoicePage.jsx` |
| Reusable form sections | `client/src/components/` |
| Live preview | `client/src/components/InvoicePreview.jsx` |
| PDF download mutation | `client/src/hooks/mutations/useGenerateInvoice.js` |
| HTTP client | `client/src/services/invoiceService.js` |
| Default invoice values | `client/src/lib/invoiceDefaults.js` |
| API route | `server/routes/invoiceRoutes.js` → `POST /api/invoice/generate` |
| Request validation | `server/middleware/validateInvoice.js` |
| PDF generation entry | `server/controllers/invoiceController.js` |
| PDF template dispatch | `server/utils/pdf/pdfBuilder.js` |
| PDF templates | `server/utils/pdf/templates/classic.js`, `modern.js` |

## Stack Notes

- No Redux in this project — all state is local to `CreateInvoicePage`
- No MongoDB/Mongoose — this project has no persistence layer
- `pdf-lib` is used server-side; no browser PDF libraries
- ESM throughout (`"type": "module"` in root `package.json`); use `.js` extensions in server imports
- Tailwind v4 on the client (configured via `@tailwindcss/vite` plugin, not `tailwind.config.js`)
