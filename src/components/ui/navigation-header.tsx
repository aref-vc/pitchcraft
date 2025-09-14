'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sparkles, Home, Layout, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModeToggle } from '@/components/ui/mode-toggle';

export function NavigationHeader() {
  const pathname = usePathname();

  // Don't show navigation on editor page (full-screen experience)
  if (pathname === '/editor') {
    return null;
  }

  const navigationItems = [
    {
      href: '/',
      label: 'Home',
      icon: Home
    },
    {
      href: '/dashboard',
      label: 'Dashboard',
      icon: Layout
    },
    {
      href: '/onboarding',
      label: 'Create New',
      icon: Sparkles
    }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        {/* Logo */}
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Sparkles className="h-6 w-6" />
          <span className="hidden font-bold sm:inline-block">PitchCraft</span>
        </Link>

        {/* Main Navigation */}
        <nav className="flex items-center gap-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href ||
              (item.href === '/dashboard' && pathname.startsWith('/editor'));

            return (
              <Button
                key={item.href}
                asChild
                variant={isActive ? 'default' : 'ghost'}
                size="sm"
                className={cn(
                  "h-9 px-3",
                  isActive && "bg-accent text-accent-foreground"
                )}
              >
                  <Link href={item.href} className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              </Button>
            );
          })}
        </nav>

        {/* Right side - theme toggle and settings */}
        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:ml-2 sm:inline">Settings</span>
          </Button>
        </div>
      </div>
    </header>
  );
}