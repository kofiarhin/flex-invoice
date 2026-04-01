import { classicTemplate } from './templates/classic.js';
import { modernTemplate } from './templates/modern.js';

const templates = {
  classic: classicTemplate,
  modern: modernTemplate,
};

export const buildPdf = async (invoiceData, templateName = 'classic') => {
  const templateFn = templates[templateName] || templates.classic;
  return templateFn(invoiceData);
};
