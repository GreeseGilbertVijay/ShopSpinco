'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { getMe, type User } from '@/lib/api';
import { useAuth } from '@/components/AuthProvider';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { buttonClasses } from '@/components/ui/Button';
import { SkeletonBlock } from '@/components/ui/Skeleton';
import EmptyState from '@/components/ui/EmptyState';
import PageHeader from '@/components/dashboard/PageHeader';

function DetailCard({ label, value, icon }: { label: string; value: ReactNode; icon: ReactNode }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-orange-200 bg-orange-50">
      <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white text-orange-600 shrink-0 shadow-card">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icon}
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p>
        <p className="text-base font-semibold text-gray-900 truncate mt-0.5">{value}</p>
      </div>
    </div>
  );
}

// Profile page content, shown at /profile (customers, with the shop navbar) and at
// /dashboard/profile (super admins and admins, inside the portal shell).
export default function ProfileView() {
  const router = useRouter();
  const { logout: authLogout } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    getMe()
      .then((data) => {
        if (!data) {
          router.replace('/login');
          return;
        }
        setUser(data);
        setStatus('ready');
      })
      .catch(() => {
        setStatus('error');
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const roleLabel = user?.role === 'superAdmin' ? 'Super Admin' : user?.role === 'admin' ? 'Admin' : 'Customer';
  const initials = (user?.name || user?.email || '?').trim().charAt(0).toUpperCase();

  async function handleLogout() {
    await authLogout();
    router.push('/');
  }

  return (
    <div className="max-w-5xl w-full p-4 sm:p-6 text-left">
      <PageHeader title="My Profile" description="Your account details." />

      {status === 'loading' && (
        <Card className="p-6 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="skeleton w-20 h-20 rounded-full" />
            <div className="flex flex-col gap-2">
              <SkeletonBlock className="h-5 w-40" />
              <SkeletonBlock className="h-3 w-56" />
            </div>
          </div>
        </Card>
      )}

      {status === 'error' && (
        <EmptyState title="Could not load your profile" description="Please refresh the page or try again shortly." />
      )}

      {status === 'ready' && user && (
        <Card className="overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-orange-700 to-orange-500" aria-hidden="true" />
          <div className="px-5 sm:px-6 pb-6">
            <div className="flex flex-wrap items-end gap-4 -mt-10">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white border-4 border-white text-orange-700 text-3xl font-bold shrink-0 shadow-elevated">
                {initials}
              </div>
              <div className="flex-1 min-w-0 pb-1">
                <p className="text-xl font-bold text-gray-900! truncate">{user.name || 'Unnamed user'}</p>
                <p className="text-sm text-gray-500 truncate">{user.email}</p>
              </div>
              <Badge tone={user.role === 'customer' ? 'neutral' : 'accent'} className="mb-1">
                {roleLabel}
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <DetailCard label="Name" value={user.name || '—'} icon={<path d="M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />} />
              <DetailCard label="Email" value={user.email} icon={<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm18 2-10 7L2 6" />} />
              <DetailCard label="Account Type" value={roleLabel} icon={<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />} />
              <DetailCard
                label="Member Since"
                value={new Date(user.createdAt).toLocaleDateString()}
                icon={<path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />}
              />
            </div>

            <div className="flex justify-end mt-6 pt-5 border-t border-gray-100">
              <button type="button" onClick={handleLogout} className={buttonClasses({ variant: 'danger' })}>
                Log Out
              </button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
