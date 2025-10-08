'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Clapperboard,
  Home,
  ListVideo,
  Heart,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInput,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };
  
  const navItems = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/watchlist', icon: ListVideo, label: 'Watchlist', auth: true },
    { href: '/recommendations', icon: Sparkles, label: 'For You', auth: true },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <Clapperboard className="w-8 h-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold group-data-[collapsible=icon]:hidden">
            CineStream
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <form onSubmit={handleSearch} className="relative mb-4 group-data-[collapsible=icon]:mb-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <SidebarInput
            name="search"
            placeholder="Search movies..."
            className="pl-9 group-data-[collapsible=icon]:hidden"
          />
           <Button type="submit" size="icon" variant="ghost" className="group-data-[collapsible=icon]:flex hidden w-full">
            <Search className="h-4 w-4" />
          </Button>
        </form>

        <SidebarMenu>
          {navItems.map((item) => {
            if (item.auth && !user) return null;
            return (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label, side: 'right' }}
                  >
                    <span>
                      <item.icon />
                      <span>{item.label}</span>
                    </span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
