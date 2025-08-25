'use client';

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  UploadCloud,
  Download,
  Eye,
  File,
  Loader2,
  Package,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { aiAppScanner } from '@/ai/flows/ai-app-scanner';

interface App {
  id: number;
  name: string;
  description: string;
  version: string;
  file: File;
}

export default function StoreClient() {
  const [apps, setApps] = useState<App[]>([]);
  const [appName, setAppName] = useState('');
  const [appDescription, setAppDescription] = useState('');
  const [appVersion, setAppVersion] = useState('');
  const [appFile, setAppFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('Upload App');
  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setAppFile(event.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName || !appDescription || !appVersion || !appFile) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all fields and select a file to upload.',
        variant: 'destructive',
      });
      return;
    }

    setIsUploading(true);
    setUploadStatus('Scanning App...');

    try {
      const reader = new FileReader();
      reader.readAsText(appFile);
      reader.onload = async (e) => {
        const appContent = e.target?.result as string;
        const scanResult = await aiAppScanner({ appContent });

        if (!scanResult.isSafe) {
          toast({
            title: 'Upload Failed: Security Risk Detected',
            description: scanResult.reason,
            variant: 'destructive',
            duration: 9000
          });
          setIsUploading(false);
          setUploadStatus('Upload App');
          return;
        }

        setUploadStatus('Uploading...');
        // Simulate upload delay
        setTimeout(() => {
          const newApp: App = {
            id: Date.now(),
            name: appName,
            description: appDescription,
            version: appVersion,
            file: appFile,
          };
          setApps((prevApps) => [...prevApps, newApp]);
          setIsUploading(false);
          setUploadStatus('Upload App');
          toast({
            title: 'Upload Successful!',
            description: `${appName} has been scanned and uploaded to the store.`,
          });
          // Reset form
          setAppName('');
          setAppDescription('');
          setAppVersion('');
          setAppFile(null);
          const fileInput = document.getElementById('appFile') as HTMLInputElement;
          if (fileInput) fileInput.value = '';
        }, 1500);
      };
    } catch (err) {
        console.error(err);
        toast({
            title: "An error occurred",
            description: "Could not scan the app. Please try again.",
            variant: "destructive"
        })
        setIsUploading(false);
        setUploadStatus('Upload App');
    }
  };

  const handleDownload = (app: App) => {
    const url = URL.createObjectURL(app.file);
    const a = document.createElement('a');
    a.href = url;
    a.download = app.file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: 'Downloading...',
      description: `Your download for ${app.name} has started.`,
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">App Store</h1>
        <p className="text-muted-foreground">
          Upload your apps or browse apps from the community.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Your App</CardTitle>
          <CardDescription>
            Share your creations with the world. All apps are scanned for security.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleUpload}>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="appName">App Name</Label>
                <Input
                  id="appName"
                  placeholder="My Awesome App"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="appVersion">Version</Label>
                <Input
                  id="appVersion"
                  placeholder="1.0.0"
                  value={appVersion}
                  onChange={(e) => setAppVersion(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="appDescription">Description</Label>
              <Input
                id="appDescription"
                placeholder="A short description of your app."
                value={appDescription}
                onChange={(e) => setAppDescription(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="appFile">Application File</Label>
              <Input
                id="appFile"
                type="file"
                onChange={handleFileUpload}
                required
                className="file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary-foreground hover:file:bg-primary/90"
              />
              {appFile && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <File className="h-4 w-4" /> {appFile.name}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isUploading}>
              {isUploading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <UploadCloud className="mr-2 h-4 w-4" />
              )}
              {uploadStatus}
            </Button>
          </CardFooter>
        </form>
      </Card>

      <div>
        <h2 className="font-headline text-2xl font-bold">Available Apps</h2>
        {apps.length === 0 ? (
          <p className="mt-4 text-muted-foreground">No apps have been uploaded yet.</p>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {apps.map((app) => (
              <Card key={app.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-6 w-6" />
                    {app.name}
                  </CardTitle>
                  <CardDescription>{app.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-2">
                  <p className="text-sm text-muted-foreground">Version: {app.version}</p>
                   <div className="flex items-center gap-2 text-sm text-green-600">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Verified Safe</span>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" /> Preview
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Preview Not Available</AlertDialogTitle>
                        <AlertDialogDescription>
                          A live preview of the app would be displayed here. Since this is a demonstration, this feature is not fully implemented.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Close</AlertDialogCancel>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                  <Button size="sm" onClick={() => handleDownload(app)}>
                    <Download className="mr-2 h-4 w-4" /> Download
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
