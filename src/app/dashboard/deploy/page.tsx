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
  List,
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

export default function DeployPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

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
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold">Deploy Your Site</h1>
        <p className="mt-2 text-muted-foreground">
          Choose your preferred method to get your website live in seconds.
        </p>
      </div>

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
                    <Input type="file" className="sr-only" multiple onChange={(e) => setFiles(Array.from(e.target.files || []))}/>
                  </>
                ) : (
                  <div className="flex flex-col items-center">
                    <File className="mb-4 h-12 w-12 text-primary" />
                    <p className="font-semibold">{files.length} file(s) selected</p>
                    <Button variant="link" size="sm" onClick={() => setFiles([])}>Clear selection</Button>
                  </div>
                )}
              </div>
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
                <Button size="lg">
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
            <Button size="lg" className="w-full sm:w-auto" onClick={handleDeploy} disabled={isUploading}>
                {isUploading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Rocket className="mr-2 h-4 w-4" />
                )}
                {isUploading ? "Deploying..." : "Deploy"}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
