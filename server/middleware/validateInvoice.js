import { body, validationResult } from 'express-validator';

export const validateInvoice = [
  body('invoiceNumber').notEmpty().withMessage('Invoice number is required'),
  body('issueDate').notEmpty().withMessage('Issue date is required'),
  body('dueDate').notEmpty().withMessage('Due date is required'),
  body('client.name').notEmpty().withMessage('Client name is required'),
  body('client.address').notEmpty().withMessage('Client address is required'),
  body('business.name').notEmpty().withMessage('Business name is required'),
  body('business.address').notEmpty().withMessage('Business address is required'),
  body('items')
    .isArray({ min: 1 })
    .withMessage('At least one line item is required'),
  body('items.*.description')
    .notEmpty()
    .withMessage('Item description is required'),
  body('items.*.quantity')
    .isFloat({ min: 0.01 })
    .withMessage('Quantity must be greater than 0'),
  body('items.*.price')
    .isFloat({ min: 0 })
    .withMessage('Price must be 0 or greater'),
  body('taxRate')
    .isFloat({ min: 0, max: 100 })
    .withMessage('Tax rate must be between 0 and 100'),
  body('template').optional().isString(),
  body('notes').optional().isString(),
  body('terms').optional().isString(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        errors: errors.array(),
      });
    }
    next();
  },
];
