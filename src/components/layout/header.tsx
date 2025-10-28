'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const getTitle = (pathname: string) => {
  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname === '/topics') return 'Physics Topics';
  if (pathname.startsWith('/topics/')) return 'Topic Details';
  if (pathname === '/diagram') return 'Concept Map';
  return 'Physics Insights';
};

export function Header() {
  const pathname = usePathname();
  const title = getTitle(pathname);

  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30 peer-data-[variant=inset]:bg-background">
        <SidebarTrigger className="md:hidden"/>
        <h1 className="text-xl font-semibold">{title}</h1>
        <div className="ml-auto">
            <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>
        </div>
    </header>
  );
}
