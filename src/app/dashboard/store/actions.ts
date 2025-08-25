'use server';

import { aiAppScanner } from '@/ai/flows/ai-app-scanner';
import { revalidatePath } from 'next/cache';

// This is a mock database. In a real application, you would use a real database.
const apps: App[] = [];

interface App {
  id: number;
  name: string;
  description: string;
  version: string;
  // In a real app, you would store the file in a cloud storage and keep the URL here.
  // For simplicity, we are keeping the file content in memory.
  fileContent: string; 
  fileName: string;
}

export async function getApps(): Promise<App[]> {
  return Promise.resolve(apps);
}

export async function uploadApp(data: FormData) {
  const appName = data.get('appName') as string;
  const appDescription = data.get('appDescription') as string;
  const appVersion = data.get('appVersion') as string;
  const appFile = data.get('appFile') as File;

  if (!appName || !appDescription || !appVersion || !appFile) {
    return { error: 'Missing Information' };
  }

  const appContent = await appFile.text();

  const scanResult = await aiAppScanner({ appContent });

  if (!scanResult.isSafe) {
    return { error: `Security Risk Detected: ${scanResult.reason}` };
  }

  const newApp: App = {
    id: Date.now(),
    name: appName,
    description: appDescription,
    version: appVersion,
    fileContent: appContent,
    fileName: appFile.name
  };
  
  apps.push(newApp);

  revalidatePath('/dashboard/store');

  return { success: true };
}

export async function downloadApp(app: App) {
    const blob = new Blob([app.fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    return url;
}
