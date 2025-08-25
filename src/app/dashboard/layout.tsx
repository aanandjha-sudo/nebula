'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bot,
  Globe,
  LayoutDashboard,
  PanelLeft,
  Store,
  UploadCloud,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import { UserNav } from '@/components/user-nav';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/deploy', icon: UploadCloud, label: 'Deploy New Site' },
  { href: '/dashboard/browser', icon: Globe, label: 'AI Browser' },
  { href: '/dashboard/assistant', icon: Bot, label: 'AI Assistant' },
  { href: '/dashboard/store', icon: Store, label: 'App Store' },
];

function MobileSidebar({ children }: { children: React.ReactNode }) {
  return (
      <div className="min-h-screen w-full">
        <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0">
              <Sidebar
                variant="sidebar"
                collapsible="none"
                className="h-full"
              >
                {children}
              </Sidebar>
            </SheetContent>
          </Sheet>
          <div className="flex-1">
             <Logo />
          </div>
          <UserNav />
        </header>
        <main className="p-4 sm:px-6 sm:py-0">{children}</main>
      </div>
  )
}

function DesktopSidebar({ children }: { children: React.ReactNode }) {
  return (
      <div className="flex min-h-screen w-full">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="border-r"
        >
          {children}
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-end gap-4 border-b bg-background px-6">
            <UserNav />
          </header>
          <main className="flex-1 overflow-auto bg-muted/40 p-6">
            {children}
          </main>
        </div>
      </div>
  )
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const sidebarContent = (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="items-center text-center">
        <div className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          <p>Using 1 of 3 free projects.</p>
          <Button variant="link" size="sm" className="h-auto p-0 text-accent">Upgrade Now</Button>
        </div>
      </SidebarFooter>
    </>
  );

  return (
    <SidebarProvider>
      {isMobile ? (
        <MobileSidebar>
          {sidebarContent}
        </MobileSidebar>
      ) : (
        <DesktopSidebar>
          {sidebarContent}
        </DesktopSidebar>
      )}
      <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-end gap-4 border-b bg-background px-6">
            <UserNav />
          </header>
          <main className="flex-1 overflow-auto bg-muted/40 p-6">
            {children}
          </main>
        </div>
    </SidebarProvider>
  )
}