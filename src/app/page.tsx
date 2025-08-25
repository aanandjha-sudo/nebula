import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Github,
  UploadCloud,
  Search,
  Bot,
  Globe,
  LogIn,
  Rocket,
} from 'lucide-react';
import { Logo } from '@/components/logo';

export default function Home() {
  const features = [
    {
      icon: <UploadCloud className="h-8 w-8 text-primary" />,
      title: 'Effortless File Upload',
      description:
        'Drag and drop your website files. We handle the rest, getting your site live in minutes.',
    },
    {
      icon: <Github className="h-8 w-8 text-primary" />,
      title: 'Direct GitHub Integration',
      description:
        'Connect your repositories for seamless, automated deployments with every push.',
    },
    {
      icon: <Search className="h-8 w-8 text-primary" />,
      title: 'Integrated AI Browser',
      description:
        'A built-in browser with AI-powered search to summarize results and accelerate research.',
    },
    {
      icon: <Bot className="h-8 w-8 text-primary" />,
      title: 'AI Website Assistant',
      description:
        'Get intelligent, best-practice suggestions to improve your website’s performance and design.',
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Free Custom Subdomains',
      description:
        'Claim your space on the web with a free `.webhost.app` or `.nebula.live` subdomain.',
    },
    {
      icon: <Rocket className="h-8 w-8 text-primary" />,
      title: 'Instant Global Deployment',
      description:
        'Your app goes live on Google-backed infrastructure, ensuring speed and reliability.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <Logo />
          <Button asChild variant="ghost">
            <Link href="/dashboard">
              <LogIn className="mr-2 h-4 w-4" />
              Login
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="container relative py-20 text-center md:py-32">
          <div className="absolute inset-0 -z-10 mx-auto grid h-full w-full grid-cols-2 -space-x-52 opacity-20">
            <div className="blur-[106px] h-56 bg-gradient-to-br from-primary to-purple-400"></div>
            <div className="blur-[106px] h-32 bg-gradient-to-r from-accent to-sky-400"></div>
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Deploy Your Vision, Instantly
          </h1>
          <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl">
            Nebula Host is the all-in-one platform to publish, host, and enhance
            your websites with the power of AI. Go from code to live in seconds.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link href="/dashboard">
                <LogIn className="mr-2" />
                Login with Google
              </Link>
            </Button>
          </div>
        </section>

        <section id="features" className="container py-16 md:py-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              A Universe of Features
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Everything you need to build, deploy, and grow your online
              presence.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="flex flex-col text-center transition-all hover:shadow-lg hover:-translate-y-1">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline text-xl">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex h-20 flex-col items-center justify-between gap-2 sm:flex-row">
          <Logo />
          <div className="flex items-center gap-4">
            <Button variant="link" size="sm" asChild>
                <Link href="/terms">Terms of Service</Link>
            </Button>
            <Button variant="link" size="sm" asChild>
                <Link href="/privacy">Privacy Policy</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Nebula Host. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
