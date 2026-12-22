import { NextResponse } from 'next/server';
import { parseSearchParams } from '../../../lib/search';
import { search } from '../../../lib/repository';

const headers = { 'Cache-Control': 'no-store' };
export function GET(request: Request) {
  const input = parseSearchParams(new URL(request.url).searchParams);
  if (!input) return NextResponse.json({ error: 'Invalid search parameters' }, { status: 400, headers });
  return NextResponse.json(search(input.query, input.mode, input.page, input.limit), { headers });
}
