import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ArrowUpRight,
  Bot,
  PlusCircle,
  Settings,
} from 'lucide-react';

const projects = [
  {
    name: 'My Portfolio',
    domain: 'portfolio.webhost.app',
    status: 'Live',
    image: 'https://placehold.co/600x400',
    aiHint: 'portfolio website'
  },
  {
    name: 'Side Project X',
    domain: 'project-x.nebula.live',
    status: 'Live',
    image: 'https://placehold.co/600x400',
    aiHint: 'SaaS landing'
  },
  {
    name: 'E-commerce Store',
    domain: 'ecom-store.webhost.app',
    status: 'Draft',
    image: 'https://placehold.co/600x400',
    aiHint: 'online store'
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your projects.
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/deploy">
            <PlusCircle className="mr-2 h-4 w-4" />
            Deploy New Site
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Card key={index} className="flex flex-col overflow-hidden transition-all hover:shadow-xl">
            <CardHeader className="p-0">
              <div className="relative aspect-video">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover"
                  data-ai-hint={project.aiHint}
                />
              </div>
              <div className="p-6 pb-2">
                <div className="flex items-start justify-between">
                  <CardTitle className="font-headline text-xl">
                    {project.name}
                  </CardTitle>
                  <Badge
                    variant={project.status === 'Live' ? 'default' : 'secondary'}
                    className={project.status === 'Live' ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}
                  >
                    {project.status}
                  </Badge>
                </div>
                <CardDescription className="mt-1">
                  <Link
                    href={`https://${project.domain}`}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
                  >
                    {project.domain}
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-6 pt-0"></CardContent>
            <CardFooter className="bg-muted/50 p-4">
              <div className="flex w-full justify-end gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/dashboard/assistant">
                    <Bot className="mr-2 h-4 w-4" /> AI Assistant
                  </Link>
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="mr-2 h-4 w-4" /> Manage
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
        <Link href="/dashboard/deploy" className="group">
          <Card className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-transparent p-6 text-center transition-all hover:border-primary hover:bg-primary/5">
              <PlusCircle className="mb-4 h-12 w-12 text-muted-foreground transition-colors group-hover:text-primary" />
              <h3 className="font-headline text-lg font-semibold">
                Deploy a New Site
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Upload files or connect a GitHub repository.
              </p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
