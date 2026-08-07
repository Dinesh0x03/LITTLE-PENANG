import nodemailer from 'nodemailer';
import { OrderRecord } from '../types/menu';

export async function sendOrderConfirmationEmail(order: OrderRecord): Promise<boolean> {
  const gasUrl = process.env.GOOGLE_APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycby7eFJR6imvF3iT_xNWVfT6lFW_S5hCFZHhQCVSbHHFirkD0aka2KdJHYdZfQ4Am1bQ/exec';

  const itemsHtml = order.items
    .map(
      (item) => `
      <tr style="border-bottom: 1px solid #e2e8f0;">
        <td style="padding: 12px; color: #1e293b; font-weight: 600;">${item.name}</td>
        <td style="padding: 12px; color: #64748b; text-align: center;">x${item.quantity}</td>
        <td style="padding: 12px; color: #0f172a; font-weight: 700; text-align: right;">£${(item.price * item.quantity).toFixed(2)}</td>
      </tr>
    `
    )
    .join('');

  const cookInstructionsBlock = order.cookInstructions
    ? `
    <div style="background-color: #fff7ed; border-left: 4px solid #f97316; padding: 14px; margin: 16px 0; border-radius: 6px;">
      <h4 style="margin: 0 0 6px 0; color: #c2410c; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">👨‍🍳 Instructions for the Cook</h4>
      <p style="margin: 0; color: #7c2d12; font-size: 14px; font-style: italic;">"${order.cookInstructions}"</p>
    </div>
    `
    : '';

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Order Confirmation - Little Penang</title>
    </head>
    <body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #e2e8f0;">
        
        <!-- Header Banner -->
        <div style="background-color: #0c2b20; padding: 28px 24px; text-align: center;">
          <h1 style="color: #c8a355; margin: 0; font-size: 26px; letter-spacing: 1px; font-weight: 800;">LITTLE PENANG</h1>
          <p style="color: #e2e8f0; margin: 6px 0 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 2px;">Authentic Malaysian Hawker Food</p>
        </div>

        <!-- Body Container -->
        <div style="padding: 28px 24px;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px stroke #f1f5f9; padding-bottom: 16px;">
            <div>
              <h2 style="margin: 0; color: #0f172a; font-size: 20px;">Order Receipt</h2>
              <p style="margin: 4px 0 0 0; color: #64748b; font-size: 13px;">Thank you for your order, ${order.customerName}!</p>
            </div>
            <div style="text-align: right;">
              <span style="background-color: #fef3c7; color: #92400e; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 20px;">${order.id}</span>
            </div>
          </div>

          <!-- Customer & Order Metadata -->
          <div style="background-color: #f8fafc; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <table style="width: 100%; font-size: 13px; color: #334155; border-collapse: collapse;">
              <tr>
                <td style="padding: 4px 0;"><strong>Customer Email:</strong></td>
                <td style="padding: 4px 0; text-align: right;">${order.customerEmail}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0;"><strong>Phone:</strong></td>
                <td style="padding: 4px 0; text-align: right;">${order.customerPhone}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0;"><strong>Order Type:</strong></td>
                <td style="padding: 4px 0; text-align: right; text-transform: capitalize;">${order.orderType} ${order.orderType === 'table' ? `(Table #${order.tableNumber})` : ''}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0;"><strong>Date & Time:</strong></td>
                <td style="padding: 4px 0; text-align: right;">${new Date(order.createdAt).toLocaleString()}</td>
              </tr>
            </table>
          </div>

          <!-- Cook Instructions if provided -->
          ${cookInstructionsBlock}

          <!-- Items Table -->
          <h3 style="color: #0f172a; font-size: 15px; margin-top: 24px; margin-bottom: 12px;">Ordered Items</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <thead>
              <tr style="background-color: #f1f5f9; color: #475569; text-align: left;">
                <th style="padding: 10px 12px;">Item</th>
                <th style="padding: 10px 12px; text-align: center;">Qty</th>
                <th style="padding: 10px 12px; text-align: right;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <!-- Summary Totals -->
          <div style="margin-top: 20px; border-top: 2px solid #f1f5f9; padding-top: 16px;">
            <table style="width: 100%; font-size: 14px; color: #475569;">
              <tr>
                <td style="padding: 4px 0;">Subtotal</td>
                <td style="padding: 4px 0; text-align: right;">£${order.subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0;">VAT Included (20%)</td>
                <td style="padding: 4px 0; text-align: right;">£${order.vat.toFixed(2)}</td>
              </tr>
              <tr style="font-size: 18px; font-weight: 800; color: #0c2b20;">
                <td style="padding: 10px 0 0 0;">Total Paid</td>
                <td style="padding: 10px 0 0 0; text-align: right; color: #c8a355;">£${order.total.toFixed(2)}</td>
              </tr>
            </table>
          </div>

          <!-- Footer Message -->
          <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 12px;">
            <p style="margin: 0 0 6px 0;">Blend Family Food Hall, Sheffield City Centre, S1 2AN</p>
            <p style="margin: 0;">Little Penang Sheffield &copy; ${new Date().getFullYear()}</p>
          </div>

        </div>
      </div>
    </body>
    </html>
  `;

  // 1. Primary: Send via Google Apps Script Web App Endpoint
  if (gasUrl) {
    try {
      console.log(`[Email Service] Dispatching order payload to Google Apps Script for ${order.customerEmail}...`);
      const response = await fetch(gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          id: order.id,
          orderId: order.id,
          customerName: order.customerName,
          customerEmail: order.customerEmail,
          customerPhone: order.customerPhone,
          orderType: order.orderType,
          tableNumber: order.tableNumber || '',
          cookInstructions: order.cookInstructions || '',
          items: order.items,
          subtotal: order.subtotal,
          vat: order.vat,
          total: order.total,
          createdAt: order.createdAt,
          htmlContent,
        }),
        redirect: 'follow',
      });

      console.log(`[Email Service] Google Apps Script HTTP response status: ${response.status}`);
      if (response.status === 401) {
        console.warn('[Email Service Warning] 401 Unauthorized from Google Apps Script. Please ensure deployment setting "Who has access" is set to "Anyone".');
      }
      return response.status === 200 || response.status === 302;
    } catch (err) {
      console.error('[Email Service] Google Apps Script error:', err);
    }
  }

  // 2. Secondary Fallback: Nodemailer SMTP
  try {
    const gmailUser = process.env.GMAIL_USER || process.env.SMTP_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;

    let transporter: nodemailer.Transporter;

    if (gmailUser && gmailPass) {
      transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: gmailUser, pass: gmailPass },
      });
    } else {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: { user: testAccount.user, pass: testAccount.pass },
      });
    }

    const info = await transporter.sendMail({
      from: '"Little Penang Sheffield" <orders@littlepenang.co.uk>',
      to: order.customerEmail,
      subject: `Order Confirmation ${order.id} - Little Penang`,
      html: htmlContent,
    });

    console.log(`[Email Service Fallback] Dispatched via Nodemailer. Message ID: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error('[Email Service Fallback Error]:', error);
    return false;
  }
}
