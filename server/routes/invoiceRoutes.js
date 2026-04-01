import { Router } from 'express';
import { generateInvoice } from '../controllers/invoiceController.js';
import { validateInvoice } from '../middleware/validateInvoice.js';

const router = Router();

router.post('/generate', validateInvoice, generateInvoice);

export default router;
