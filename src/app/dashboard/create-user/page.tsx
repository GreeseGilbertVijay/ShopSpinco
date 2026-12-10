'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createUser, ApiError } from '@/lib/api';
import PageHeader from '@/components/dashboard/PageHeader';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import PasswordField from '@/components/PasswordField';
import { buttonClasses } from '@/components/ui/Button';

type Role = 'admin' | 'customer';

const ROLE_OPTIONS: { value: Role; label: string; description: string }[] = [
  { value: 'admin', label: 'Admin', description: 'Can host the quizzes and view their leaderboards only.' },
  { value: 'customer', label: 'Customer', description: 'Shop account that can request quotes.' },
];

const EMPTY_FORM = { name: '', email: '', password: '', role: 'admin' as Role };

const labelCls = 'block text-sm font-medium text-gray-700 mb-1.5';

export default function CreateUserPage() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');
    try {
      const user = await createUser(form);
      setStatus('success');
      setMessage(`${user.role === 'admin' ? 'Admin' : 'Customer'} account created for ${user.email}. They can log in now.`);
      setForm({ ...EMPTY_FORM, role: form.role });
    } catch (err) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        router.replace('/login');
        return;
      }
      setStatus('error');
      setMessage((err as Error).message);
    }
  }

  return (
    <div className="max-w-3xl w-full p-4 sm:p-6 text-left">
      <PageHeader title="Create User" description="Add a new Admin or Customer account. It can log in straight away — no email verification needed." />

      <Card className="p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <fieldset className="border-0 p-0 m-0">
            <legend className={labelCls}>User Role</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ROLE_OPTIONS.map((opt) => {
                const selected = form.role === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                      selected ? 'border-orange-600 bg-orange-50' : 'border-gray-200 bg-white hover:border-orange-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={opt.value}
                      checked={selected}
                      onChange={() => setForm({ ...form, role: opt.value })}
                      className="mt-1 accent-orange-600"
                    />
                    <span>
                      <span className="block font-semibold text-gray-900">{opt.label}</span>
                      <span className="block text-sm text-gray-500">{opt.description}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className={labelCls}>
                Full Name
              </label>
              <Input id="name" name="name" placeholder="Full name" value={form.name} onChange={handleChange} autoComplete="off" />
            </div>
            <div>
              <label htmlFor="email" className={labelCls}>
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="user@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="off"
                required
              />
            </div>
          </div>

          <div className="sm:max-w-[calc(50%-0.5rem)]">
            <label htmlFor="password" className={labelCls}>
              Password
            </label>
            <PasswordField
              id="password"
              name="password"
              placeholder="At least 6 characters"
              className="rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 px-3 py-2.5 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors"
              value={form.password}
              onChange={handleChange}
              minLength={6}
              autoComplete="new-password"
              required
            />
          </div>

          {status === 'success' && <p className="success m-0">{message}</p>}
          {status === 'error' && <p className="error m-0">{message}</p>}

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gray-100">
            <button
              type="submit"
              className={buttonClasses({ className: 'bg-orange-600! text-white! hover:bg-orange-700!' })}
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Creating...' : 'Create User'}
            </button>
            <Link href="/dashboard/users" className={buttonClasses({ variant: 'secondary' })}>
              Cancel
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
