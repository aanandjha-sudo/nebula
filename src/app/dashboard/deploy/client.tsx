'use client';

import { useState } from 'react';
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

export function DeployClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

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
            variant: "default"
        });
    }, 2000);
  };

  const handleGithubConnect = () => {
    toast({
        title: "Feature not available",
        description: "Connecting to GitHub is not yet implemented.",
        variant: "destructive"
    });
  }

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
                      <Button variant="link" size="sm" onClick={(e) => { e.preventDefault(); setFiles([]); if (fileInputRef.current) fileInputRef.current.value = ""; }}>Clear selection</Button>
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
            <CardContent className="text-center">
                <Button size="lg" onClick={handleGithubConnect}>
                    <Github className="mr-2 h-5 w-5" /> Connect to GitHub
                </Button>
                <p className="mt-4 text-sm text-muted-foreground">Repository list will appear here after connecting.</p>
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
            <Button size="lg" className="w-full sm:w-auto" onClick={handleDeploy} disabled={isUploading || files.length === 0}>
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
