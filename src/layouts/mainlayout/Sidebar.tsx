import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/layouts/contexts/SidebarContext';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/example', label: 'Example' },
];

export default function Sidebar() {
  const { collapsed } = useSidebar();

  return (
    <aside
      className={cn(
        'shrink-0 border-r border-zinc-200 bg-zinc-50 p-3 transition-[width]',
        collapsed ? 'w-16' : 'w-56',
      )}
    >
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              cn(
                'rounded-md px-3 py-2 text-sm',
                isActive ? 'bg-zinc-200 font-medium' : 'hover:bg-zinc-100',
                collapsed && 'px-2 text-center',
              )
            }
          >
            {collapsed ? link.label.charAt(0) : link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
