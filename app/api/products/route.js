import db from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const products = db.getProducts();
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
