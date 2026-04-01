import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export const classicTemplate = async (data) => {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const margin = 50;
  let y = height - margin;

  const black = rgb(0, 0, 0);
  const gray = rgb(0.4, 0.4, 0.4);
  const lightGray = rgb(0.85, 0.85, 0.85);

  // -- Header --
  page.drawText('INVOICE', {
    x: margin,
    y,
    size: 28,
    font: fontBold,
    color: black,
  });

  page.drawText(`#${data.invoiceNumber}`, {
    x: margin,
    y: y - 22,
    size: 10,
    font: fontRegular,
    color: gray,
  });

  // Dates (right side)
  const dateX = width - margin - 150;
  page.drawText(`Issue Date: ${data.issueDate}`, {
    x: dateX,
    y,
    size: 9,
    font: fontRegular,
    color: gray,
  });
  page.drawText(`Due Date: ${data.dueDate}`, {
    x: dateX,
    y: y - 14,
    size: 9,
    font: fontRegular,
    color: gray,
  });

  y -= 60;

  // -- Parties --
  const drawParty = (label, party, x, yPos) => {
    page.drawText(label, { x, y: yPos, size: 8, font: fontBold, color: gray });
    page.drawText(party.name, {
      x,
      y: yPos - 14,
      size: 11,
      font: fontBold,
      color: black,
    });

    const lines = party.address.split('\n');
    lines.forEach((line, i) => {
      page.drawText(line, {
        x,
        y: yPos - 28 - i * 12,
        size: 9,
        font: fontRegular,
        color: gray,
      });
    });

    let offset = 28 + lines.length * 12;
    if (party.email) {
      page.drawText(party.email, {
        x,
        y: yPos - offset,
        size: 9,
        font: fontRegular,
        color: gray,
      });
      offset += 12;
    }
    if (party.phone) {
      page.drawText(party.phone, {
        x,
        y: yPos - offset,
        size: 9,
        font: fontRegular,
        color: gray,
      });
    }
  };

  drawParty('FROM', data.business, margin, y);
  drawParty('TO', data.client, width / 2 + 20, y);

  y -= 100;

  // -- Line Items Table --
  const colDesc = margin;
  const colQty = 340;
  const colPrice = 400;
  const colAmount = width - margin - 60;

  // Header row
  page.drawRectangle({
    x: margin,
    y: y - 4,
    width: width - margin * 2,
    height: 20,
    color: lightGray,
  });

  page.drawText('Description', { x: colDesc + 4, y: y, size: 8, font: fontBold, color: black });
  page.drawText('Qty', { x: colQty, y: y, size: 8, font: fontBold, color: black });
  page.drawText('Price', { x: colPrice, y: y, size: 8, font: fontBold, color: black });
  page.drawText('Amount', { x: colAmount, y: y, size: 8, font: fontBold, color: black });

  y -= 24;

  // Item rows
  data.items.forEach((item) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.price) || 0;
    const amount = qty * price;

    const desc = truncate(item.description, 45);

    page.drawText(desc, { x: colDesc + 4, y, size: 9, font: fontRegular, color: black });
    page.drawText(String(qty), { x: colQty, y, size: 9, font: fontRegular, color: black });
    page.drawText(`$${price.toFixed(2)}`, { x: colPrice, y, size: 9, font: fontRegular, color: black });
    page.drawText(`$${amount.toFixed(2)}`, { x: colAmount, y, size: 9, font: fontRegular, color: black });

    y -= 18;
  });

  y -= 10;

  // -- Totals --
  const totalsX = colPrice;
  const totalsValX = colAmount;

  page.drawText('Subtotal:', { x: totalsX, y, size: 9, font: fontRegular, color: gray });
  page.drawText(`$${data.totals.subtotal.toFixed(2)}`, {
    x: totalsValX,
    y,
    size: 9,
    font: fontRegular,
    color: black,
  });
  y -= 16;

  page.drawText(`Tax (${data.totals.taxRate}%):`, {
    x: totalsX,
    y,
    size: 9,
    font: fontRegular,
    color: gray,
  });
  page.drawText(`$${data.totals.taxAmount.toFixed(2)}`, {
    x: totalsValX,
    y,
    size: 9,
    font: fontRegular,
    color: black,
  });
  y -= 18;

  page.drawLine({
    start: { x: totalsX, y: y + 4 },
    end: { x: width - margin, y: y + 4 },
    thickness: 1,
    color: lightGray,
  });

  page.drawText('Total:', { x: totalsX, y, size: 11, font: fontBold, color: black });
  page.drawText(`$${data.totals.total.toFixed(2)}`, {
    x: totalsValX,
    y,
    size: 11,
    font: fontBold,
    color: black,
  });

  y -= 40;

  // -- Notes & Terms --
  if (data.notes) {
    page.drawText('Notes', { x: margin, y, size: 8, font: fontBold, color: gray });
    y -= 14;
    wrapText(data.notes, 80).forEach((line) => {
      page.drawText(line, { x: margin, y, size: 9, font: fontRegular, color: gray });
      y -= 12;
    });
    y -= 8;
  }

  if (data.terms) {
    page.drawText('Terms', { x: margin, y, size: 8, font: fontBold, color: gray });
    y -= 14;
    wrapText(data.terms, 80).forEach((line) => {
      page.drawText(line, { x: margin, y, size: 9, font: fontRegular, color: gray });
      y -= 12;
    });
  }

  return doc.save();
};

function truncate(str, max) {
  return str.length > max ? str.slice(0, max - 3) + '...' : str;
}

function wrapText(text, maxChars) {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      lines.push(current.trim());
      current = word;
    } else {
      current += ' ' + word;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines;
}
