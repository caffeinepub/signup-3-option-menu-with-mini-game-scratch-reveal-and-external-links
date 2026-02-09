import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import SignupPage from './pages/SignupPage';
import MenuPage from './pages/MenuPage';
import EnjoyPage from './pages/EnjoyPage';
import TodaySpecialPage from './pages/TodaySpecialPage';
import OldMemoryPage from './pages/OldMemoryPage';
import AppLayout from './components/AppLayout';

const rootRoute = createRootRoute({
  component: AppLayout,
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: SignupPage,
});

const menuRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/menu',
  component: MenuPage,
});

const enjoyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/enjoy',
  component: EnjoyPage,
});

const todaySpecialRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/today-special',
  component: TodaySpecialPage,
});

const oldMemoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/old-memory',
  component: OldMemoryPage,
});

const routeTree = rootRoute.addChildren([
  signupRoute,
  menuRoute,
  enjoyRoute,
  todaySpecialRoute,
  oldMemoryRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
