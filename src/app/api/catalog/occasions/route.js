import { NextResponse } from 'next/server';
import { occasionSummary } from '@/server/services/productService';

export async function GET() {
  return NextResponse.json(await occasionSummary(['WEDDING', 'PROM', 'DINNER']));
}
