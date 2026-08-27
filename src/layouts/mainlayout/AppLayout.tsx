import { Outlet } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/layouts/contexts/SidebarContext';
import Footer from '@/layouts/mainlayout/Footer';
import Header from '@/layouts/mainlayout/Header';
import Sidebar from '@/layouts/mainlayout/Sidebar';

export default function AppLayout() {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className={cn('min-w-0 flex-1 p-4', collapsed ? 'max-w-full' : undefined)}>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
