# FlexInvoice — Detailed Technical Specification

Source: Project Brief

---

## 1. Product Definition

### Goal
A lightweight invoice generator that:
- captures invoice data
- renders live previews
- generates downloadable PDFs via code-based layouts (pdf-lib)

### Non-Goals (MVP)
- Auth
- Dashboard/history
- Payments
- Multi-tenant complexity

---

## 2. Core User Flow

[Form Input] → [Template Selection] → [Live Preview] → [Download Click] → [API] → [PDF Download]

---

## 3. System Architecture

Client:
- React (Vite)
- Form State
- Template Renderer
- API Layer
- React Query

Server:
- Express
- Controller
- PDF Builder
- Template functions

---

## 4. Data Model

```ts
type Invoice = {
  invoiceNumber: string
  issueDate: string
  dueDate: string
  client: { name: string; email?: string; address?: string }
  business: { name: string; email?: string; address?: string }
  items: { description: string; quantity: number; unitPrice: number }[]
  taxRate?: number
  notes?: string
  terms?: string
  template: string
}
```

---

## 5. Frontend Structure

```
client/src/
  app/
  components/
  pages/
  routes/
  services/
  hooks/
  lib/
  utils/
```

---

## 6. Backend Structure

```
server/
  config/
  controllers/
  routes/
  utils/pdf/
  middleware/
```

---

## 7. API

POST /api/invoice/generate

Returns: PDF (application/pdf)

---

## 8. PDF Engine

- pdf-lib
- Templates = functions
- Each template handles layout manually

---

## 9. Calculations

```js
export const calculateTotals = (items, taxRate = 0) => {
  const subtotal = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0)
  const tax = subtotal * (taxRate / 100)
  return { subtotal, tax, total: subtotal + tax }
}
```

---

## 10. Validation

Frontend + Backend:
- Required fields
- Numeric constraints
- Items must exist

---

## 11. Error Handling

Standard response:

```json
{
  "success": false,
  "message": "Validation error"
}
```

---

## 12. Edge Cases

- Long descriptions
- Many items
- Zero tax
- Missing optional fields

---

## 13. Testing

Frontend: Vitest  
Backend: Jest + Supertest  

---

## 14. File Naming

invoice-{invoiceNumber}.pdf

---

## 15. Future Extensions

- MongoDB
- Auth
- Email
- Branding

---

## 16. MVP Checklist

- Form
- Template selection
- Preview
- PDF generation
- Download
- Validation

---

## 17. Key Decisions

- No HTML-to-PDF
- Templates as functions
- No DB initially
