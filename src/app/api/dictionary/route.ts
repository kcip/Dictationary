import { NextRequest, NextResponse } from 'next/server';
import type { DictionaryApiResponse } from '@/types/dictionary';

const BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

export async function GET(request: NextRequest) {
  const word = request.nextUrl.searchParams.get('word')?.trim();

  if (!word) {
    return NextResponse.json({ error: 'word param required' }, { status: 400 });
  }

  if (!/^[a-zA-Z'-]+$/.test(word)) {
    return NextResponse.json({ error: 'Invalid word format' }, { status: 400 });
  }

  try {
    const upstream = await fetch(`${BASE_URL}/${encodeURIComponent(word)}`, {
      next: { revalidate: 3600 },
    });

    if (upstream.status === 404) {
      const body = await upstream.json();
      return NextResponse.json(body, { status: 404 });
    }

    if (!upstream.ok) {
      return NextResponse.json(
        { error: 'Upstream dictionary service error' },
        { status: 502 }
      );
    }

    const data: DictionaryApiResponse = await upstream.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to reach dictionary service' }, { status: 503 });
  }
}
