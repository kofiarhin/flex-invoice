import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export const modernTemplate = async (data) => {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const margin = 50;
  let y = height - margin;

  const dark = rgb(0.12, 0.12, 0.14);
  const accent = rgb(0.2, 0.45, 0.95);
  const white = rgb(1, 1, 1);
  const gray = rgb(0.5, 0.5, 0.5);

  // -- Dark header bar --
  page.drawRectangle({
    x: 0,
    y: height - 100,
    width,
    height: 100,
    color: dark,
  });

  page.drawText('INVOICE', {
    x: margin,
    y: height - 55,
    size: 26,
    font: fontBold,
    color: white,
  });

  page.drawText(`#${data.invoiceNumber}`, {
    x: margin,
    y: height - 75,
    size: 10,
    font: fontRegular,
    color: rgb(0.7, 0.7, 0.7),
  });

  // Dates
  const dateX = width - margin - 140;
  page.drawText(`Issued: ${data.issueDate}`, {
    x: dateX,
    y: height - 55,
    size: 9,
    font: fontRegular,
    color: rgb(0.7, 0.7, 0.7),
  });
  page.drawText(`Due: ${data.dueDate}`, {
    x: dateX,
    y: height - 69,
    size: 9,
    font: fontRegular,
    color: rgb(0.7, 0.7, 0.7),
  });

  y = height - 130;

  // -- Parties --
  const drawParty = (label, party, x, yPos) => {
    page.drawText(label, { x, y: yPos, size: 8, font: fontBold, color: accent });
    page.drawText(party.name, {
      x,
      y: yPos - 16,
      size: 11,
      font: fontBold,
      color: dark,
    });

    const lines = party.address.split('\n');
    lines.forEach((line, i) => {
      page.drawText(line, {
        x,
        y: yPos - 30 - i * 12,
        size: 9,
        font: fontRegular,
        color: gray,
      });
    });

    let offset = 30 + lines.length * 12;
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
  drawParty('BILL TO', data.client, width / 2 + 20, y);

  y -= 100;

  // -- Line Items --
  const colDesc = margin;
  const colQty = 340;
  const colPrice = 400;
  const colAmount = width - margin - 60;

  // Accent header bar
  page.drawRectangle({
    x: margin - 8,
    y: y - 4,
    width: width - margin * 2 + 16,
    height: 22,
    color: accent,
  });

  page.drawText('Description', { x: colDesc, y: y + 1, size: 8, font: fontBold, color: white });
  page.drawText('Qty', { x: colQty, y: y + 1, size: 8, font: fontBold, color: white });
  page.drawText('Price', { x: colPrice, y: y + 1, size: 8, font: fontBold, color: white });
  page.drawText('Amount', { x: colAmount, y: y + 1, size: 8, font: fontBold, color: white });

  y -= 24;

  // Alternating rows
  data.items.forEach((item, i) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.price) || 0;
    const amount = qty * price;

    if (i % 2 === 0) {
      page.drawRectangle({
        x: margin - 8,
        y: y - 4,
        width: width - margin * 2 + 16,
        height: 18,
        color: rgb(0.96, 0.96, 0.98),
      });
    }

    const desc = truncate(item.description, 45);

    page.drawText(desc, { x: colDesc, y, size: 9, font: fontRegular, color: dark });
    page.drawText(String(qty), { x: colQty, y, size: 9, font: fontRegular, color: dark });
    page.drawText(`$${price.toFixed(2)}`, { x: colPrice, y, size: 9, font: fontRegular, color: dark });
    page.drawText(`$${amount.toFixed(2)}`, { x: colAmount, y, size: 9, font: fontRegular, color: dark });

    y -= 18;
  });

  y -= 12;

  // -- Totals --
  const totalsX = colPrice;
  const totalsValX = colAmount;

  page.drawText('Subtotal:', { x: totalsX, y, size: 9, font: fontRegular, color: gray });
  page.drawText(`$${data.totals.subtotal.toFixed(2)}`, {
    x: totalsValX,
    y,
    size: 9,
    font: fontRegular,
    color: dark,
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
    color: dark,
  });
  y -= 6;

  // Accent divider
  page.drawRectangle({
    x: totalsX,
    y,
    width: width - margin - totalsX,
    height: 2,
    color: accent,
  });
  y -= 16;

  page.drawText('Total:', { x: totalsX, y, size: 12, font: fontBold, color: dark });
  page.drawText(`$${data.totals.total.toFixed(2)}`, {
    x: totalsValX,
    y,
    size: 12,
    font: fontBold,
    color: accent,
  });

  y -= 40;

  // -- Notes & Terms --
  if (data.notes) {
    page.drawText('Notes', { x: margin, y, size: 8, font: fontBold, color: accent });
    y -= 14;
    wrapText(data.notes, 80).forEach((line) => {
      page.drawText(line, { x: margin, y, size: 9, font: fontRegular, color: gray });
      y -= 12;
    });
    y -= 8;
  }

  if (data.terms) {
    page.drawText('Terms & Conditions', { x: margin, y, size: 8, font: fontBold, color: accent });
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
