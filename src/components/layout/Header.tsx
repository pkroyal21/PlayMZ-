'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import UserNav from '@/components/auth/UserNav';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function Header() {
  const { user, loading } = useAuth();
  
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 md:px-6">
        <SidebarTrigger className="md:hidden" />
        <div className="w-full flex justify-end">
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
    </header>
  );
}
