import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Resume from '@/lib/models/resume';

export async function GET() {
  await connectToDatabase();
  const list = await Resume.find().limit(20).lean();
  return NextResponse.json({ data: list });
}

export async function POST(request: Request) {
  await connectToDatabase();
  const body = await request.json();
  const created = await Resume.create(body);
  return NextResponse.json({ data: created });
}
