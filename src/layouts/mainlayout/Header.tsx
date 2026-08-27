import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/layouts/contexts/AuthContext';
import { useSidebar } from '@/layouts/contexts/SidebarContext';

export default function Header() {
  const { user, logout } = useAuth();
  const { toggle } = useSidebar();

  return (
    <header className="flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4">
      <div className="flex items-center gap-2">
        <Button type="button" variant="ghost" size="icon" onClick={toggle} aria-label="Toggle sidebar">
          <Menu />
        </Button>
        <span className="font-semibold">AptiQuest</span>
      </div>
      <div className="flex items-center gap-3 text-sm">
        <span>{user ? `${user.first_name} ${user.last_name}`.trim() || user.username : ''}</span>
        <Button type="button" variant="outline" size="sm" onClick={logout}>
          Logout
        </Button>
      </div>
    </header>
  );
}
