'use client';

import { useState } from 'react';
import { Bot, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { aiWebsiteAssistant } from '@/ai/flows/ai-website-assistant';
import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';

const placeholderHtml = `<!DOCTYPE html>
<html>
<head>
  <title>My Awesome Page</title>
</head>
<body>
  <header>
    <h1>Welcome!</h1>
  </header>
  <main>
    <p>This is my website. There's not much here yet.</p>
  </main>
</body>
</html>`;

export default function AssistantClient() {
  const [websiteContent, setWebsiteContent] = useState(placeholderHtml);
  const [userQuery, setUserQuery] = useState('How can I improve my SEO?');
  const [suggestions, setSuggestions] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const getSuggestions = async () => {
    if (!websiteContent || !userQuery) return;

    setIsLoading(true);
    setError('');
    setSuggestions('');

    try {
      const result = await aiWebsiteAssistant({ websiteContent, userQuery });
      setSuggestions(result.suggestions);
    } catch (err) {
      setError('Failed to get AI suggestions. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader>
        <PageHeaderHeading>AI Website Assistant</PageHeaderHeading>
        <PageHeaderDescription>
          Paste your code and ask for improvements. Our AI will guide you.
        </PageHeaderDescription>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Analyze Your Website</CardTitle>
          <CardDescription>
            Provide your website's code and a question to get AI-powered suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="websiteContent">Website HTML Content</Label>
            <Textarea
              id="websiteContent"
              value={websiteContent}
              onChange={(e) => setWebsiteContent(e.target.value)}
              placeholder="Paste your website's HTML here..."
              className="h-64 font-mono text-xs"
            />
          </div>
          <div>
            <Label htmlFor="userQuery">Your Question</Label>
            <Input
              id="userQuery"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder="e.g., How can I improve accessibility?"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={getSuggestions} disabled={isLoading || !websiteContent || !userQuery}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Get Suggestions
          </Button>
        </CardFooter>
      </Card>
      
      {isLoading && (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border p-8">
          <Bot className="h-12 w-12 animate-pulse text-primary" />
          <p className="font-semibold">AI Assistant is analyzing...</p>
          <p className="text-sm text-muted-foreground">
            Generating suggestions based on your code and query.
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

      {suggestions && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none text-foreground prose-p:my-2 prose-li:my-1 prose-ul:my-2">
              {suggestions.split('\n').map((line, index) => {
                if (line.startsWith('* ')) {
                    return <li key={index}>{line.substring(2)}</li>;
                }
                if (line.trim() === '') {
                    return <br key={index} />;
                }
                return <p key={index}>{line}</p>;
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
