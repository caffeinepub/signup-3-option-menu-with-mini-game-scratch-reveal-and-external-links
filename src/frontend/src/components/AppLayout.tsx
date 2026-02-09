import { Outlet } from '@tanstack/react-router';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-peach-50 dark:from-rose-950 dark:via-pink-950 dark:to-orange-950">
      <Outlet />
    </div>
  );
}
