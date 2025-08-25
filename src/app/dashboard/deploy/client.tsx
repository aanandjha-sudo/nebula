'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  Github,
  UploadCloud,
  File,
  Loader2,
  Rocket,
  GitPullRequest,
  CheckCircle,
  ShieldCheck,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import React from 'react';
import { cn } from '@/lib/utils';

interface Repo {
  id: number;
  name: string;
  description: string | null;
}

export function DeployClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isGithubConnected, setIsGithubConnected] = useState(false);
  const [isLoadingGithub, setIsLoadingGithub] = useState(false);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [selectedRepo, setSelectedRepo] = useState<number | null>(null);

  const { toast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    // Check if the user has been redirected back from GitHub with a success flag
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('github') === 'success') {
      setIsGithubConnected(true);
      fetchRepos();
      // Clean up the URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else {
      // Check connection status on load
      checkGithubConnection();
    }
  }, []);

  const checkGithubConnection = async () => {
    try {
      const response = await fetch('/api/auth/github/status');
      const data = await response.json();
      if (data.connected) {
        setIsGithubConnected(true);
        fetchRepos();
      }
    } catch (error) {
      console.error('Error checking GitHub connection:', error);
    }
  };

  const fetchRepos = async () => {
    setIsLoadingGithub(true);
    try {
      const response = await fetch('/api/github/repos');
      if (response.ok) {
        const data = await response.json();
        setRepos(data);
      } else {
        toast({
          title: 'Failed to fetch repositories',
          description: 'Please try reconnecting your GitHub account.',
          variant: 'destructive',
        });
        setIsGithubConnected(false);
      }
    } catch (error) {
      console.error('Error fetching repositories:', error);
      toast({
        title: 'An error occurred',
        description: 'Could not fetch your GitHub repositories.',
        variant: 'destructive',
      });
    } finally {
      setIsLoadingGithub(false);
    }
  };


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFiles(Array.from(event.target.files));
    }
  };

  const handleFileDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer.files) {
      setFiles(Array.from(event.dataTransfer.files));
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };
  
  const handleDeploy = () => {
    setIsUploading(true);
    setTimeout(() => {
        setIsUploading(false);
        toast({
            title: "Deployment Successful!",
            description: "Your website is now live.",
        });
    }, 2000);
  };

  const handleGithubConnect = () => {
    setIsLoadingGithub(true);
    toast({
        title: "Redirecting to GitHub...",
        description: "Please authorize the application to continue.",
    });
    // This redirects the user to our backend route, which then redirects to GitHub
    // We use window.top.location to break out of the iframe in the preview environment
    window.top.location.href = '/api/auth/github/connect';
  }

  const isDeployDisabled = () => {
    const activeTab = document.querySelector('[data-state="active"]')?.getAttribute('data-value');
    if (activeTab === 'upload') {
      return files.length === 0;
    }
    if (activeTab === 'github') {
      return selectedRepo === null;
    }
    return true;
  };


  return (
    <>
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload">
            <UploadCloud className="mr-2 h-4 w-4" /> Upload Files
          </TabsTrigger>
          <TabsTrigger value="github">
            <Github className="mr-2 h-4 w-4" /> From GitHub
          </TabsTrigger>
        </TabsList>
        <TabsContent value="upload">
          <Card>
            <CardHeader>
              <CardTitle>Drag & Drop</CardTitle>
              <CardDescription>
                Upload your project files directly from your computer.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Label htmlFor="file-upload" className="cursor-pointer">
                <div
                  onDrop={handleFileDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                  className="flex min-h-[200px] w-full flex-col items-center justify-center rounded-md border-2 border-dashed p-8 text-center"
                >
                  {files.length === 0 ? (
                    <>
                      <UploadCloud className="mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="font-semibold">
                        Drag and drop your files here
                      </p>
                      <p className="text-sm text-muted-foreground">
                        or click to browse
                      </p>
                    </>
                  ) : (
                    <div className="flex flex-col items-center">
                      <File className="mb-4 h-12 w-12 text-primary" />
                      <p className="font-semibold">{files.length} file(s) selected</p>
                      <Button variant="link" size="sm" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setFiles([]); if (fileInputRef.current) fileInputRef.current.value = ""; }}>Clear selection</Button>
                    </div>
                  )}
                </div>
              </Label>
              <Input
                ref={fileInputRef}
                id="file-upload"
                type="file"
                className="sr-only"
                multiple
                onChange={handleFileChange}
              />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="github">
          <Card>
            <CardHeader>
              <CardTitle>Connect to GitHub</CardTitle>
              <CardDescription>
                Deploy automatically from your GitHub repositories.
              </CardDescription>
            </CardHeader>
            <CardContent className="min-h-[200px]">
              {!isGithubConnected ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <Button size="lg" onClick={handleGithubConnect} disabled={isLoadingGithub}>
                      {isLoadingGithub ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      ) : (
                        <Github className="mr-2 h-5 w-5" />
                      )}
                      {isLoadingGithub ? 'Connecting...' : 'Connect to GitHub'}
                    </Button>
                    <p className="mt-4 text-sm text-muted-foreground">You'll be redirected to GitHub to authorize.</p>
                  </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-green-600">
                    <ShieldCheck className="h-5 w-5" />
                    <p className="font-medium">GitHub Account Connected</p>
                  </div>
                   {isLoadingGithub && !repos.length ? (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <p>Loading repositories...</p>
                    </div>
                   ) : (
                    <div className="space-y-2">
                        {repos.map((repo) => (
                        <div
                            key={repo.id}
                            onClick={() => setSelectedRepo(repo.id)}
                            className={cn(
                            "flex cursor-pointer items-start gap-4 rounded-lg border p-4 transition-all hover:bg-accent",
                            selectedRepo === repo.id && "border-primary ring-2 ring-primary"
                            )}
                        >
                            <GitPullRequest className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" />
                            <div className="flex-grow">
                            <p className="font-medium">{repo.name}</p>
                            <p className="text-sm text-muted-foreground">{repo.description || 'No description'}</p>
                            </div>
                        </div>
                        ))}
                    </div>
                   )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Card className="mt-6">
        <CardHeader>
            <CardTitle>Configure Domain</CardTitle>
            <CardDescription>Choose a free subdomain for your new site.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                    <Label htmlFor="subdomain">Subdomain</Label>
                    <Input id="subdomain" placeholder="my-awesome-site" />
                </div>
                <div>
                    <Label htmlFor="domain">Domain</Label>
                    <Select defaultValue=".webhost.app">
                        <SelectTrigger id="domain">
                            <SelectValue placeholder="Select domain" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value=".webhost.app">.webhost.app</SelectItem>
                            <SelectItem value=".nebula.live">.nebula.live</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
            <Button size="lg" className="w-full sm:w-auto" onClick={handleDeploy} disabled={isUploading || isDeployDisabled()}>
                {isUploading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Rocket className="mr-2 h-4 w-4" />
                )}
                {isUploading ? "Deploying..." : "Deploy"}
            </Button>
        </CardFooter>
      </Card>
    </>
  );
}
