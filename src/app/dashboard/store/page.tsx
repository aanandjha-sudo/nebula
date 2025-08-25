import StoreClient from './client';
import { getApps } from './actions';
import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';

export const dynamic = 'force-dynamic';

export default async function StorePage() {
  const apps = await getApps();
  return <StoreClient initialApps={apps} />;
}
