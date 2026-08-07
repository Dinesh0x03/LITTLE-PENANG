import { supabaseAdmin } from './supabase';
import { OrderRecord } from '../types/menu';

export async function saveOrder(order: OrderRecord): Promise<OrderRecord> {
  const dbRecord = {
    id: order.id,
    customer_name: order.customerName,
    customer_email: order.customerEmail,
    customer_phone: order.customerPhone,
    order_type: order.orderType,
    table_number: order.tableNumber || null,
    cook_instructions: order.cookInstructions || null,
    items: order.items,
    subtotal: order.subtotal,
    vat: order.vat,
    total: order.total,
    status: order.status || 'pending',
    created_at: order.createdAt || new Date().toISOString(),
  };

  console.log(`[Supabase Admin DB] Inserting order ${order.id} for ${order.customerName} via Service Role client...`);

  const { data, error } = await supabaseAdmin
    .from('orders')
    .insert([dbRecord])
    .select();

  if (error) {
    console.error('[Supabase DB Error] Failed to insert order into remote Supabase database:', error);
    throw new Error(`Remote Supabase DB Error: ${error.message}`);
  }

  console.log(`[Supabase DB Success] Order ${order.id} saved strictly to remote Supabase DB via Service Role!`, data);
  return order;
}

export async function getAllOrders(): Promise<OrderRecord[]> {
  const { data, error } = await supabaseAdmin
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[Supabase DB Error] Failed to fetch orders from remote Supabase database:', error);
    throw new Error(`Remote Supabase DB Error: ${error.message}`);
  }

  return (data || []).map((row: any) => ({
    id: row.id,
    customerName: row.customer_name,
    customerEmail: row.customer_email,
    customerPhone: row.customer_phone,
    orderType: row.order_type,
    tableNumber: row.table_number || '',
    cookInstructions: row.cook_instructions || '',
    items: row.items,
    subtotal: Number(row.subtotal),
    vat: Number(row.vat),
    total: Number(row.total),
    status: row.status,
    createdAt: row.created_at,
  }));
}
