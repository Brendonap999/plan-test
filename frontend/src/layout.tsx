import { Outlet } from 'react-router';
import './App.css';
import { Menu } from '@/components/Menu';
import { Toaster } from 'sonner';

export const Layout = () => {
  return (
    <>
      <Menu />
      <main className="p-4 w-[95%] flex flex-col mx-auto">
        <Outlet />
      </main>
      <Toaster />
    </>
  );
};
