'use client';

import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';

interface NavLeaf {
  label: string;
  href: string;
  icon?: ReactNode;
}

interface NavGroup {
  label: string;
  icon: ReactNode;
  children: NavLeaf[];
}

type NavItem = NavLeaf | NavGroup;

function Icon({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons = {
  home: <Icon><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" /></Icon>,
  box: <Icon><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" /><path d="M3 8l9 5 9-5M12 13v8" /></Icon>,
  file: <Icon><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></Icon>,
  users: <Icon><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></Icon>,
  quiz: <Icon><circle cx="12" cy="12" r="9" /><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01" /></Icon>,
  user: <Icon><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="7" r="4" /></Icon>,
  shop: <Icon><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6Z" /><path d="M3 6h18M16 10a4 4 0 0 1-8 0" /></Icon>,
  logout: <Icon><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></Icon>,
};

const QUIZ_GROUP: NavGroup = {
  label: 'Quizzes',
  icon: icons.quiz,
  children: [
    { label: 'Cytiva Product Category Quiz', href: '/dashboard/cytiva-product-category-quiz' },
    { label: 'Lab Essentials Quiz', href: '/dashboard/lab-essentials-quiz' },
    { label: 'Nitrosamines Quiz', href: '/dashboard/nitrosamines-quiz' },
  ],
};

const SUPER_ADMIN_NAV: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: icons.home },
  {
    label: 'Products',
    icon: icons.box,
    children: [
      { label: 'View Products', href: '/dashboard/products' },
      { label: 'Create Product', href: '/dashboard/create-product' },
    ],
  },
  { label: 'Submissions', href: '/dashboard/submissions', icon: icons.file },
  {
    label: 'Users',
    icon: icons.users,
    children: [
      { label: 'Customers', href: '/dashboard/users?role=customer' },
      { label: 'All Users', href: '/dashboard/users' },
      { label: 'Create User', href: '/dashboard/create-user' },
    ],
  },
  QUIZ_GROUP,
  { label: 'My Profile', href: '/dashboard/profile', icon: icons.user },
];

// The quiz-only "admin" role can only reach the quiz dashboards (see ADMIN_ALLOWED_PATHS in proxy.ts).
const ADMIN_NAV: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: icons.home },
  QUIZ_GROUP,
  { label: 'My Profile', href: '/dashboard/profile', icon: icons.user },
];

function isGroup(item: NavItem): item is NavGroup {
  return 'children' in item;
}

function useIsActive() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return (href: string) => {
    const [path, query] = href.split('?');
    if (path === '/dashboard') return pathname === '/dashboard';
    // Edit Product belongs under Products.
    const pathMatches =
      pathname === path || pathname.startsWith(`${path}/`) || (path === '/dashboard/products' && pathname.startsWith('/dashboard/edit-product'));
    if (!pathMatches) return false;
    const role = searchParams.get('role');
    if (query) return `role=${role}` === query;
    // "All Users" shouldn't light up while a role filter is applied.
    return path !== '/dashboard/users' || !role;
  };
}

function SidebarNav({ items, onNavigate }: { items: NavItem[]; onNavigate: () => void }) {
  const isActive = useIsActive();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  return (
    <nav className="flex flex-col gap-1">
      {items.map((item) => {
        if (!isGroup(item)) {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-[15px] font-medium no-underline transition-colors ${
                active ? 'bg-orange-600 text-white! shadow-card' : 'text-gray-700 hover:bg-orange-100/70 hover:text-gray-900'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        }

        const hasActiveChild = item.children.some((child) => isActive(child.href));
        const open = openGroups[item.label] ?? true;
        return (
          <div key={item.label}>
            <button
              type="button"
              onClick={() => setOpenGroups((prev) => ({ ...prev, [item.label]: !open }))}
              aria-expanded={open}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[15px] font-medium bg-transparent border-0 cursor-pointer transition-colors text-left ${
                hasActiveChild ? 'text-orange-700' : 'text-gray-700 hover:bg-orange-100/70 hover:text-gray-900'
              }`}
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>
                <Icon size={16}><path d="m6 9 6 6 6-6" /></Icon>
              </span>
            </button>
            {open && (
              <div className="flex flex-col gap-1 mt-1 ml-4 pl-4 border-l-2 border-orange-200">
                {item.children.map((child) => {
                  const active = isActive(child.href);
                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onNavigate}
                      className={`px-3 py-2 rounded-lg text-sm no-underline transition-colors ${
                        active
                          ? 'bg-orange-600 text-white! font-semibold shadow-card'
                          : 'text-gray-600 hover:bg-orange-100/70 hover:text-gray-900'
                      }`}
                    >
                      {child.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function UserMenu() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  if (!user) return null;

  const roleLabel = user.role === 'superAdmin' ? 'Super Admin' : user.role === 'admin' ? 'Quiz Admin' : 'Customer';
  const displayName = user.name || user.email;
  const initial = displayName.trim().charAt(0).toUpperCase();

  async function handleLogout() {
    setOpen(false);
    await logout();
    router.push('/');
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-3 bg-transparent border-0 cursor-pointer text-white text-left p-1 rounded-lg hover:bg-white/10"
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-orange-700 font-bold text-lg shrink-0">
          {initial}
        </span>
        <span className="hidden sm:flex flex-col leading-tight">
          <span className="font-semibold text-[15px] max-w-[200px] truncate">{displayName}</span>
          <span className="text-xs text-orange-100">{roleLabel}</span>
        </span>
        <Icon size={18}><path d="m6 9 6 6 6-6" /></Icon>
      </button>

      {open && (
        <div role="menu" className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-gray-200 shadow-lifted py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100 mb-1">
            <p className="text-sm font-semibold text-gray-900! truncate">{displayName}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
          <Link href="/dashboard/profile" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 no-underline hover:bg-orange-50">
            {icons.user}
            My Profile
          </Link>
          {user.role !== 'admin' && (
            <Link href="/" role="menuitem" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 no-underline hover:bg-orange-50">
              {icons.shop}
              Go to Shop
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 text-sm text-danger bg-transparent border-0 cursor-pointer text-left hover:bg-danger-subtle"
          >
            {icons.logout}
            Log Out
          </button>
        </div>
      )}
    </div>
  );
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isQuizAdmin = user?.role === 'admin';
  const navItems = isQuizAdmin ? ADMIN_NAV : SUPER_ADMIN_NAV;

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-gray-50 text-left">
      <header className="h-16 shrink-0 flex items-center justify-between gap-4 px-3 sm:px-5 bg-gradient-to-r from-orange-700 to-orange-500 text-white shadow-elevated">
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 bg-transparent border-0 text-white cursor-pointer rounded-lg hover:bg-white/10"
            aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setSidebarOpen((v) => !v)}
          >
            <Icon size={22}>{sidebarOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}</Icon>
          </button>
          <Link href="/dashboard" className="flex items-center bg-white rounded-lg px-2.5 py-1.5 no-underline shrink-0">
            <img src="/logo.png" alt="Spinco" className="h-7 w-auto" />
          </Link>
          <span className="hidden sm:block w-px h-8 bg-white/40" aria-hidden="true" />
          <span className="text-lg sm:text-2xl font-bold tracking-tight truncate">
            {isQuizAdmin ? 'Quiz Host Portal' : 'ShopSpinco Admin Portal'}
          </span>
        </div>
        <UserMenu />
      </header>

      <div className="flex-1 flex min-h-0 relative">
        {sidebarOpen && (
          <div className="lg:hidden absolute inset-0 z-20 bg-gray-950/40" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
        )}
        <aside
          className={`absolute lg:static inset-y-0 left-0 z-30 w-64 shrink-0 bg-orange-50 border-r border-orange-100 overflow-y-auto p-3 transition-transform lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <Suspense fallback={null}>
            <SidebarNav items={navItems} onNavigate={() => setSidebarOpen(false)} />
          </Suspense>
        </aside>

        <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
