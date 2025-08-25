'use client';

import React, { useState, useTransition } from 'react';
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
  File as FileIcon,
  Loader2,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { uploadApp } from './actions';
import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';

interface App {
  id: number;
  name: string;
  description: string;
  version: string;
  fileContent: string;
  fileName: string;
}

export default function StoreClient({ initialApps }: { initialApps: App[] }) {
  const [apps, setApps] = useState<App[]>(initialApps);
  const [appFile, setAppFile] = useState<File | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const formRef = React.useRef<HTMLFormElement>(null);


  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setAppFile(event.target.files[0]);
    }
  };

  const handleUpload = async (formData: FormData) => {
    startTransition(async () => {
      const result = await uploadApp(formData);

      if (result?.error) {
        toast({
          title: 'Upload Failed',
          description: result.error,
          variant: 'destructive',
          duration: 9000,
        });
      } else {
        toast({
          title: 'Upload Successful!',
          description: `${formData.get('appName')} has been scanned and uploaded to the store.`,
        });
        formRef.current?.reset();
        setAppFile(null);
        // This is a temporary workaround to refresh the list of apps.
        // In a real application, you would likely use a more robust solution.
        window.location.reload();
      }
    });
  };

  const handleDownload = (app: App) => {
    const blob = new Blob([app.fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = app.fileName;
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
      <PageHeader>
        <PageHeaderHeading>App Store</PageHeaderHeading>
        <PageHeaderDescription>
          Upload your apps or browse apps from the community.
        </PageHeaderDescription>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Upload Your App</CardTitle>
          <CardDescription>
            Share your creations with the world. All apps are scanned for security.
          </CardDescription>
        </CardHeader>
        <form ref={formRef} action={handleUpload}>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="appName">App Name</Label>
                <Input
                  id="appName"
                  name="appName"
                  placeholder="My Awesome App"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="appVersion">Version</Label>
                <Input
                  id="appVersion"
                  name="appVersion"
                  placeholder="1.0.0"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="appDescription">Description</Label>
              <Input
                id="appDescription"
                name="appDescription"
                placeholder="A short description of your app."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="appFile">Application File</Label>
              <Input
                id="appFile"
                name="appFile"
                type="file"
                onChange={handleFileUpload}
                required
                className="file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary-foreground hover:file:bg-primary/90"
              />
              {appFile && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileIcon className="h-4 w-4" /> {appFile.name}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <UploadCloud className="mr-2 h-4 w-4" />
              )}
              {isPending ? 'Scanning & Uploading...' : 'Upload App'}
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
