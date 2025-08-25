'use client';

import { useState } from 'react';
import { Loader2, Search, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { aiSearchSummarizer } from '@/ai/flows/ai-search-summarizer';
import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';

export default function BrowserClient() {
  const [query, setQuery] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsLoading(true);
    setError('');
    setSummary('');
    setSearched(true);

    try {
      // In a real app, you would fetch search results from an API here.
      // For this simulation, we'll use a placeholder string.
      const simulatedSearchResults = `
        Result 1: A comprehensive guide to Next.js 14 features, including Server Actions and the App Router.
        Result 2: Official Next.js documentation on how to get started.
        Result 3: Stack Overflow discussion on migrating from Pages Router to App Router.
        Result 4: Tutorial on Vercel for deploying Next.js applications.
      `;

      const result = await aiSearchSummarizer({
        query,
        searchResults: simulatedSearchResults,
      });
      setSummary(result.summary);
    } catch (err) {
      setError('Failed to get AI summary. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader>
        <PageHeaderHeading>AI Browser</PageHeaderHeading>
        <PageHeaderDescription>
          Get AI-powered summaries for any search query.
        </PageHeaderDescription>
      </PageHeader>

      <form onSubmit={handleSearch} className="flex gap-2">
        <Input
          type="search"
          placeholder="Search the web with AI..."
          className="flex-grow text-base"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button type="submit" disabled={isLoading || !query}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Search className="mr-2 h-4 w-4" />
          )}
          Search
        </Button>
      </form>

      {isLoading && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border p-8">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="font-semibold">AI is thinking...</p>
          <p className="text-sm text-muted-foreground">
            Analyzing search results for &quot;{query}&quot;
          </p>
        </div>
      )}

      {error && (
        <Card className="border-destructive bg-destructive/10">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      {summary && (
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              AI Summary for &quot;{query}&quot;
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none text-foreground">
                <p>{summary}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {searched && !isLoading && (
        <div>
          <h2 className="mb-4 text-xl font-semibold">
            Simulated Google Search Results
          </h2>
          <div className="space-y-6">
            <div className="group">
              <a href="#" className="text-lg text-blue-800 group-hover:underline">
                A Comprehensive Guide to {query}
              </a>
              <p className="text-sm text-green-700">
                https://guide-to-topic.com/
              </p>
              <p className="text-muted-foreground">
                An in-depth article covering all aspects of {query}, from basic concepts to advanced techniques. Perfect for beginners and experts alike.
              </p>
            </div>
            <div className="group">
              <a href="#" className="text-lg text-blue-800 group-hover:underline">
                Official Documentation for {query}
              </a>
              <p className="text-sm text-green-700">
                https://official-docs.org/{query.toLowerCase().replace(' ', '-')}/
              </p>
              <p className="text-muted-foreground">
                The official documentation. Get the most accurate and up-to-date information directly from the source.
              </p>
            </div>
            <div className="group">
              <a href="#" className="text-lg text-blue-800 group-hover:underline">
                {query} - Top 10 Tips and Tricks
              </a>
              <p className="text-sm text-green-700">
                https://blog.toptips.com/{query.toLowerCase().replace(' ', '-')}-tricks
              </p>
              <p className="text-muted-foreground">
                Boost your productivity with these top 10 tips and tricks. Learn shortcuts and best practices.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
