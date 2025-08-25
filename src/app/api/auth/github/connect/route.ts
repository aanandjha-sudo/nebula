// src/app/api/auth/github/connect/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  // IMPORTANT: Replace these with your actual GitHub OAuth App credentials
  // You should store these in environment variables, not directly in the code.
  const githubClientId = process.env.GITHUB_CLIENT_ID || 'YOUR_GITHUB_CLIENT_ID';
  
  // This is the scope of permissions we are requesting from the user.
  // 'repo' scope allows us to list their public and private repositories.
  const scope = 'repo';

  // Construct the URL to redirect the user to GitHub for authorization.
  const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${githubClientId}&scope=${scope}`;

  // Redirect the user to the GitHub authorization page.
  return NextResponse.redirect(githubAuthUrl);
}
