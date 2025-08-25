'use server';

import { aiAppScanner } from '@/ai/flows/ai-app-scanner';
import { db } from '@/lib/firebase';
import { addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

// This is a mock database. In a real application, you would use a real database.
// const apps: App[] = [];

export interface App {
  id: string;
  name: string;
  description: string;
  version: string;
  // In a real app, you would store the file in a cloud storage and keep the URL here.
  // For simplicity, we are keeping the file content in memory.
  fileContent: string; 
  fileName: string;
  createdAt: any;
}

export async function getApps(): Promise<App[]> {
  const querySnapshot = await getDocs(collection(db, "apps"));
  const apps = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as App));
  return apps;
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

  try {
    await addDoc(collection(db, "apps"), {
        name: appName,
        description: appDescription,
        version: appVersion,
        fileContent: appContent,
        fileName: appFile.name,
        createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error adding document: ", error);
    return { error: 'Failed to upload app to the database.' };
  }
  
  revalidatePath('/dashboard/store');

  return { success: true };
}

export async function downloadApp(app: App) {
    const blob = new Blob([app.fileContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    return url;
}
