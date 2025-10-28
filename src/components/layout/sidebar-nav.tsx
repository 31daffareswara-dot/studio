'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, GitFork } from 'lucide-react';
import { SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter } from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/topics', label: 'Topics', icon: BookOpen },
  { href: '/diagram', label: 'Concept Map', icon: GitFork },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
    <SidebarHeader>
      <Link href="/dashboard" className="flex items-center gap-2.5">
          <Button variant="ghost" size="icon" className="shrink-0 size-10 rounded-lg">
            <Logo className="size-5 text-primary" />
          </Button>
          <span className="text-lg font-semibold overflow-hidden group-data-[collapsible=icon]:hidden">
            Physics Insights
          </span>
      </Link>
    </SidebarHeader>
    <SidebarContent>
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === link.href}
              tooltip={{ children: link.label }}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarContent>
    <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <Separator className="my-1" />
        <div className="p-2 flex items-center gap-2">
            <Avatar className="size-8">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="text-sm font-semibold">User</span>
                <span className="text-xs text-muted-foreground">user@email.com</span>
            </div>
        </div>
    </SidebarFooter>
    </>
  );
}
