'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import UserNav from '@/components/auth/UserNav';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '../ui/button';
import Link from 'next/link';
import CategoryScroller from '../movies/CategoryScroller';

export default function Header() {
  const { user, loading } = useAuth();
  
  return (
    <header className="sticky top-0 z-30 flex h-auto flex-col items-center gap-4 border-b bg-background/95 px-4 pb-2 pt-4 backdrop-blur-sm md:px-6 md:pt-4">
        <div className="flex w-full items-center justify-between">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1 text-center md:hidden">
            {/* Mobile-only title or logo can go here if needed */}
          </div>
          <div className="flex flex-1 justify-end">
              {loading ? (
                   <div className="w-10 h-10 bg-muted rounded-full animate-pulse" />
              ) : user ? (
                  <UserNav />
              ) : (
                  <Button asChild>
                      <Link href="/login">Login</Link>
                  </Button>
              )}
          </div>
        </div>
        <div className="w-full">
            <CategoryScroller />
        </div>
    </header>
  );
}
