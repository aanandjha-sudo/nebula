// src/app/api/auth/github/callback/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(new URL('/dashboard/deploy?github=error', request.url));
  }
    
  // IMPORTANT: Replace these with your actual GitHub OAuth App credentials
  // You should store these in environment variables.
  const githubClientId = process.env.GITHUB_CLIENT_ID || 'YOUR_GITHUB_CLIENT_ID';
  const githubClientSecret = process.env.GITHUB_CLIENT_SECRET || 'YOUR_GITHUB_CLIENT_SECRET';

  try {
    // Exchange the temporary code for an access token
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        client_id: githubClientId,
        client_secret: githubClientSecret,
        code: code,
      }),
    });

    const tokenData = await tokenResponse.json();

    if (tokenData.error) {
        console.error('GitHub OAuth Error:', tokenData.error_description);
        return NextResponse.redirect(new URL('/dashboard/deploy?github=error', request.url));
    }

    const accessToken = tokenData.access_token;
    
    // Securely store the access token in an HTTP-only cookie.
    // This prevents it from being accessed by client-side JavaScript.
    cookies().set('github_access_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });

    // Redirect the user back to the deploy page with a success indicator.
    return NextResponse.redirect(new URL('/dashboard/deploy?github=success', request.url));
  } catch (error) {
    console.error('Failed to exchange code for token:', error);
    return NextResponse.redirect(new URL('/dashboard/deploy?github=error', request.url));
  }
}
