import { PageHeader, PageHeaderDescription, PageHeaderHeading } from '@/components/page-header';
import { DeployClient } from './client';

export default function DeployPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader className="text-center">
        <PageHeaderHeading>Deploy Your Site</PageHeaderHeading>
        <PageHeaderDescription>
          Choose your preferred method to get your website live in seconds.
        </PageHeaderDescription>
      </PageHeader>
      <DeployClient />
    </div>
  );
}
