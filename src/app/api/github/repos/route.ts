// src/app/api/github/repos/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const cookieStore = cookies();
  const accessToken = cookieStore.get('github_access_token')?.value;

  if (!accessToken) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  try {
    const reposResponse = await fetch('https://api.github.com/user/repos?sort=updated&per_page=20', {
      headers: {
        Authorization: `token ${accessToken}`,
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!reposResponse.ok) {
        const errorData = await reposResponse.json();
        console.error("GitHub API Error:", errorData.message);
        return NextResponse.json({ error: 'Failed to fetch repositories from GitHub' }, { status: reposResponse.status });
    }

    const reposData = await reposResponse.json();
    
    // We only need a few fields for the frontend
    const filteredRepos = reposData.map((repo: any) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
    }));

    return NextResponse.json(filteredRepos);
  } catch (error) {
    console.error('Error fetching repositories:', error);
    return NextResponse.json({ error: 'An internal server error occurred' }, { status: 500 });
  }
}
