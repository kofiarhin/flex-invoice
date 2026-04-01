# FlexInvoice Implementation Plan

## Overview
FlexInvoice is a full-stack invoice generator app that allows users to create, preview, and download invoices as PDFs.

---

## 1. Build Order

### Phase 1 — Foundation
- Setup monorepo structure:
  - package.json at root
  - client/
  - server/
- Setup:
  - React (Vite), Tailwind, TanStack Query
  - Node.js + Express
- Add:
  - centralized error handling
  - API response helpers
  - validation utilities
  - test setup (Vitest + Jest)

### Phase 2 — Invoice Domain
- Define invoice data structure
- Implement totals calculation (subtotal, tax, total)
- Add default values and initial state

### Phase 3 — Frontend MVP
- Pages:
  - CreateInvoicePage
- Components:
  - InvoiceForm
  - PartyDetailsSection
  - LineItemsEditor
  - TemplateSelector
  - InvoicePreview
  - TotalsSummary
  - DownloadInvoiceButton
- Features:
  - dynamic line items
  - live totals
  - validation
  - real-time preview

### Phase 4 — Backend PDF Pipeline
- Endpoint:
  POST /api/invoice/generate
- Flow:
  - validate input
  - calculate totals
  - select template
  - generate PDF (pdf-lib)
  - return file

### Phase 5 — QA & Polish
- test edge cases
- ensure layout consistency
- handle overflow and long content

---

## 2. Folder Structure

### Root
- package.json
- .env
- .gitignore
- client/
- server/

### Client
- app/
- components/
- hooks/
- lib/
- pages/
- routes/
- services/
- utils/

### Server
- config/
- controllers/
- middleware/
- routes/
- utils/pdf/templates/

---

## 3. Core Decisions

- Use local state for form (no Redux for MVP)
- Use TanStack Query for PDF generation
- Templates = pure layout functions
- Preview uses React (not actual PDF render)
- Validate on both frontend and backend

---

## 4. API Contract

### POST /api/invoice/generate

Request:
- invoiceNumber
- issueDate
- dueDate
- client
- business
- items
- taxRate
- notes
- terms
- template

Response:
- PDF file (invoice-{invoiceNumber}.pdf)

Error:
- { success: false, message }

---

## 5. Tasks

### Client
- build form
- build line items editor
- build preview
- add template switching
- implement download

### Server
- create route/controller
- validate payload
- generate PDF
- implement templates

---

## 6. Testing

### Frontend (Vitest)
- totals calculation
- template switching
- validation

### Backend (Jest)
- valid/invalid payloads
- PDF response
- template selection

---

## 7. Edge Cases

- long descriptions
- many items
- zero tax
- missing optional fields

---

## 8. MVP Milestones

1. Form + preview
2. Template switching
3. PDF generation
4. Second template + tests

---

## 9. Out of Scope (MVP)

- authentication
- database
- dashboard
- payments
- email sending

---

## 10. Final Goal

- fully working invoice generator
- live preview
- downloadable PDF
- clean architecture ready for scaling
