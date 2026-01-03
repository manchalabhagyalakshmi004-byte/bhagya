import Image from 'next/image';
import Link from 'next/link';
import { Bell, ChevronsLeft, ChevronsRight, Home, Settings, Users, LineChart, LogOut } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Logo } from '@/app/components/Logo';
import { users } from '@/lib/data';

// This is a placeholder for a real auth hook.
// In a real app, you'd use something like `useAuth()` from your auth provider.
const getAuthenticatedUser = (pathname: string) => {
  return pathname.startsWith('/admin')
    ? users.find((u) => u.role === 'admin')
    : users.find((u) => u.id === 'user-1');
};

// This is a server component, so we can't use hooks directly.
// We'll pass the pathname from the page to a client component if needed.
// For this layout, we can determine the role from the path on the server.
export default function AppLayout({ children, }: { children: React.ReactNode; }) {
  // A real implementation would get this from the session.
  // We'll simulate by checking the path.
  const is_admin = false; // Simplified for this example. Pages will determine layout.
  const user = is_admin ? users.find(u => u.role === 'admin') : users.find(u => u.id === 'user-1');
  const userAvatar = user?.avatarUrl || "https://picsum.photos/seed/avatar/100/100";

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-white md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Logo />
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              {/* Navigation will be passed by child layouts (user/admin) */}
            </nav>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-white px-4 lg:h-[60px] lg:px-6">
          {/* Mobile nav could go here */}
          <div className="w-full flex-1">
            {/* Can be used for search or breadcrumbs */}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <Image
                  src={userAvatar}
                  width={36}
                  height={36}
                  alt="User avatar"
                  className="rounded-full"
                  data-ai-hint="user avatar"
                />
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{user?.name}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/" className="flex items-center w-full">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
