import { NextRequest, NextResponse } from 'next/server';
import { saveOrder, getAllOrders } from '@/lib/db';
import { sendOrderConfirmationEmail } from '@/lib/email';
import { OrderRecord, CartItem } from '@/types/menu';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, type, tableNumber, cookInstructions, items } = body;

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json({ success: false, message: 'Customer name is required.' }, { status: 400 });
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json({ success: false, message: 'Valid Gmail / Email address is required.' }, { status: 400 });
    }
    if (!phone || !phone.trim()) {
      return NextResponse.json({ success: false, message: 'Contact phone number is required.' }, { status: 400 });
    }
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ success: false, message: 'Cart items cannot be empty.' }, { status: 400 });
    }

    const subtotal = items.reduce((sum: number, item: CartItem) => sum + (item.price * item.quantity), 0);
    const vat = subtotal * 0.20;
    const total = subtotal;

    const mockOrderId = 'LP-' + Math.floor(100000 + Math.random() * 900000);

    const orderRecord: OrderRecord = {
      id: mockOrderId,
      customerName: name.trim(),
      customerEmail: email.trim(),
      customerPhone: phone.trim(),
      orderType: type === 'takeaway' ? 'takeaway' : 'table',
      tableNumber: tableNumber ? String(tableNumber).trim() : '',
      cookInstructions: cookInstructions ? String(cookInstructions).trim() : '',
      items,
      subtotal,
      vat,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // 1. Save to Database
    await saveOrder(orderRecord);

    // 2. Automatically Send Order Confirmation Email to Customer
    sendOrderConfirmationEmail(orderRecord).catch((err) => {
      console.error('[Background Email Dispatch Error]:', err);
    });

    return NextResponse.json({
      success: true,
      orderId: mockOrderId,
      message: 'Order saved to database and confirmation email queued successfully.',
    });
  } catch (error: any) {
    console.error('[API /api/orders Error]:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Server error processing order.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const orders = await getAllOrders();
    return NextResponse.json({ success: true, count: orders.length, orders });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message }, { status: 500 });
  }
}
