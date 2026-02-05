import db from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const orders = db.getOrders();
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { customer_name, customer_email, items } = body; 

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'No items in order' }, { status: 400 });
    }

    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const order = db.createOrder({
      customer_name,
      customer_email,
      total,
      items // [{ id, name, price, quantity }]
    });

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
