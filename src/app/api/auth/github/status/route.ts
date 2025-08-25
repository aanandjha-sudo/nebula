// src/app/api/auth/github/status/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// This route checks if the user has a GitHub access token cookie.
export async function GET(request: NextRequest) {
  const cookieStore = cookies();
  const accessToken = cookieStore.get('github_access_token');

  if (accessToken && accessToken.value) {
    return NextResponse.json({ connected: true });
  } else {
    return NextResponse.json({ connected: false });
  }
}
