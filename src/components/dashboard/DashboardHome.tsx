'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  getProducts,
  getQuotes,
  getUsers,
  getCytivaDayEntries,
  getCytivaDaySession,
  getLabEssentialsEntries,
  getLabEssentialsSession,
  getNitrosaminesEntries,
  getNitrosaminesSession,
  type Quote,
} from '@/lib/api';
import { useAuth } from '@/components/AuthProvider';
import Tabs from '@/components/ui/Tabs';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonBlock } from '@/components/ui/Skeleton';
import { TableContainer, Table, Thead, Th, Tr, Td } from '@/components/ui/Table';
import { buttonClasses } from '@/components/ui/Button';
import PageHeader, { InfoBanner } from './PageHeader';

type Tone = 'orange' | 'green' | 'amber' | 'violet';

const toneClasses: Record<Tone, { card: string; icon: string }> = {
  orange: { card: 'bg-orange-50 border-orange-200', icon: 'text-orange-600' },
  green: { card: 'bg-green-50 border-green-200', icon: 'text-green-600' },
  amber: { card: 'bg-amber-50 border-amber-200', icon: 'text-amber-600' },
  violet: { card: 'bg-violet-50 border-violet-200', icon: 'text-violet-600' },
};

function StatCard({
  href,
  title,
  value,
  sub,
  tone,
  icon,
}: {
  href: string;
  title: string;
  value: number | null;
  sub?: { value: ReactNode; label: string };
  tone: Tone;
  icon: ReactNode;
}) {
  const t = toneClasses[tone];
  return (
    <Link
      href={href}
      className={`flex items-center gap-4 p-5 rounded-xl border no-underline text-inherit transition-all hover:-translate-y-0.5 hover:shadow-elevated ${t.card}`}
    >
      <span className={`shrink-0 ${t.icon}`}>
        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icon}
        </svg>
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900! text-[15px]">{title}</p>
        <div className="flex items-end gap-4 mt-1">
          <span className="text-3xl font-bold text-gray-900 tabular-nums">
            {value === null ? <SkeletonBlock className="h-8 w-10 inline-block" /> : value}
          </span>
          {sub && (
            <span className="pl-4 border-l border-gray-300 leading-tight">
              <span className="block text-lg font-bold text-gray-900 tabular-nums">{sub.value}</span>
              <span className="block text-xs text-gray-600">{sub.label}</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

interface QuizRow {
  title: string;
  href: string;
  participants: number;
  completed: number;
  status: { label: string; tone: 'accent' | 'success' | 'neutral' };
}

const QUIZZES = [
  { title: 'Cytiva Product Category Quiz', href: '/dashboard/cytiva-product-category-quiz', getEntries: getCytivaDayEntries, getSession: getCytivaDaySession, live: true },
  { title: 'Lab Essentials Quiz', href: '/dashboard/lab-essentials-quiz', getEntries: getLabEssentialsEntries, getSession: getLabEssentialsSession, live: false },
  { title: 'Nitrosamines Quiz', href: '/dashboard/nitrosamines-quiz', getEntries: getNitrosaminesEntries, getSession: getNitrosaminesSession, live: false },
];

async function loadQuizRows(): Promise<QuizRow[]> {
  return Promise.all(
    QUIZZES.map(async (quiz) => {
      const [{ entries }, session] = await Promise.all([quiz.getEntries(), quiz.getSession()]);
      let status: QuizRow['status'];
      if (session.completed) status = { label: 'Ended', tone: 'neutral' };
      else if (session.currentQuestion < 0) status = { label: 'Waiting room', tone: 'accent' };
      else if (quiz.live) status = { label: `Live · Q${session.currentQuestion + 1}/${session.totalQuestions}`, tone: 'success' };
      else status = { label: 'Open', tone: 'success' };
      return {
        title: quiz.title,
        href: quiz.href,
        participants: entries.length,
        completed: entries.filter((e) => e.status === 'completed').length,
        status,
      };
    })
  );
}

const ICONS = {
  box: <path d="M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8" />,
  file: <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5ZM14 3v5h5M9 13h6M9 17h6" />,
  customers: <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm14 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />,
  users: <path d="M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
  layers: <path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" />,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />,
  hex: <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2Z" />,
};
const QUIZ_ICONS = [ICONS.layers, ICONS.flask, ICONS.hex];
const QUIZ_TONES: Tone[] = ['orange', 'green', 'violet'];

function QuizzesTable({ rows }: { rows: QuizRow[] | null }) {
  if (!rows) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonBlock className="h-12 w-full" key={i} />
        ))}
      </div>
    );
  }
  return (
    <TableContainer className="bg-white">
      <Table>
        <Thead>
          <tr>
            {['Quiz', 'Participants', 'Completed', 'Status', 'Action'].map((h) => (
              <Th key={h} className={h === 'Action' ? 'text-right' : ''}>{h}</Th>
            ))}
          </tr>
        </Thead>
        <tbody>
          {rows.map((row) => (
            <Tr key={row.href}>
              <Td>
                <Link href={row.href} className="font-semibold text-orange-700 no-underline hover:underline">
                  {row.title}
                </Link>
              </Td>
              <Td className="tabular-nums">{row.participants}</Td>
              <Td className="tabular-nums">{row.completed}</Td>
              <Td>
                <Badge tone={row.status.tone}>{row.status.label}</Badge>
              </Td>
              <Td className="text-right">
                <Link href={row.href} className={buttonClasses({ size: 'sm', className: 'bg-orange-600! text-white! hover:bg-orange-700!' })}>
                  Open
                </Link>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
}

function RecentSubmissionsTable({ quotes }: { quotes: Quote[] | null }) {
  if (!quotes) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonBlock className="h-12 w-full" key={i} />
        ))}
      </div>
    );
  }
  if (quotes.length === 0) {
    return <EmptyState title="No submissions yet" description="Quote requests from customers will show up here." />;
  }
  const recent = quotes
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);
  return (
    <>
      <TableContainer className="bg-white">
        <Table className="whitespace-nowrap">
          <Thead>
            <tr>
              {['Date', 'Name', 'Company', 'Product', 'Email', 'Action'].map((h) => (
                <Th key={h} className={h === 'Action' ? 'text-right' : ''}>{h}</Th>
              ))}
            </tr>
          </Thead>
          <tbody>
            {recent.map((q) => (
              <Tr key={q._id}>
                <Td>{new Date(q.createdAt).toLocaleDateString()}</Td>
                <Td className="font-medium text-gray-900">{`${q.firstName} ${q.lastName}`.trim()}</Td>
                <Td>{q.companyName || '—'}</Td>
                <Td>{q.productName}</Td>
                <Td>{q.email}</Td>
                <Td className="text-right">
                  <Link href="/dashboard/submissions" className={buttonClasses({ size: 'sm', className: 'bg-orange-600! text-white! hover:bg-orange-700!' })}>
                    View
                  </Link>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </TableContainer>
      <p className="text-sm text-gray-600 mt-3">
        Showing {recent.length} of {quotes.length} submission{quotes.length === 1 ? '' : 's'} ·{' '}
        <Link href="/dashboard/submissions" className="text-orange-700 font-medium no-underline hover:underline">
          View all
        </Link>
      </p>
    </>
  );
}

export default function DashboardHome() {
  const { user } = useAuth();
  const isQuizAdmin = user?.role === 'admin';
  const [tab, setTab] = useState<'submissions' | 'quizzes'>('submissions');

  const [productCount, setProductCount] = useState<number | null>(null);
  const [quotes, setQuotes] = useState<Quote[] | null>(null);
  const [customerCount, setCustomerCount] = useState<number | null>(null);
  const [userCount, setUserCount] = useState<number | null>(null);
  const [quizRows, setQuizRows] = useState<QuizRow[] | null>(null);

  useEffect(() => {
    if (!user) return;
    // Failed loads just show 0 / empty rather than blocking the whole dashboard.
    loadQuizRows().then(setQuizRows).catch(() => setQuizRows([]));
    if (user.role !== 'superAdmin') return;
    getProducts().then((p) => setProductCount(p.length)).catch(() => setProductCount(0));
    getQuotes().then(setQuotes).catch(() => setQuotes([]));
    getUsers('customer').then((u) => setCustomerCount(u.length)).catch(() => setCustomerCount(0));
    getUsers().then((u) => setUserCount(u.length)).catch(() => setUserCount(0));
  }, [user]);

  const firstName = (user?.name || '').split(' ')[0];

  return (
    <div className="w-full p-4 sm:p-6">
      <PageHeader
        title="Dashboard"
        description={isQuizAdmin ? 'Host the live quizzes and view their leaderboards.' : 'Manage products, quote submissions, users and quizzes.'}
      />

      <InfoBanner>
        Welcome back{firstName ? `, ` : ''}
        {firstName && <strong>{firstName}</strong>}. Use the menu on the left — all quizzes are under the <strong>Quizzes</strong> section.
      </InfoBanner>

      {isQuizAdmin ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {QUIZZES.map((quiz, i) => {
              const row = quizRows?.find((r) => r.href === quiz.href);
              return (
                <StatCard
                  key={quiz.href}
                  href={quiz.href}
                  title={quiz.title}
                  value={row ? row.participants : null}
                  sub={row ? { value: row.completed, label: 'Completed' } : undefined}
                  tone={QUIZ_TONES[i]}
                  icon={QUIZ_ICONS[i]}
                />
              );
            })}
          </div>
          <h2 className="text-lg font-bold text-gray-900! mb-3">Quizzes</h2>
          <QuizzesTable rows={quizRows} />
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            <StatCard href="/dashboard/products" title="Products" value={productCount} tone="orange" icon={ICONS.box} />
            <StatCard href="/dashboard/submissions" title="Quote Submissions" value={quotes ? quotes.length : null} tone="green" icon={ICONS.file} />
            <StatCard href="/dashboard/users?role=customer" title="Customers" value={customerCount} tone="amber" icon={ICONS.customers} />
            <StatCard href="/dashboard/users" title="All Users" value={userCount} tone="violet" icon={ICONS.users} />
          </div>

          <Tabs
            variant="pill"
            active={tab}
            onChange={setTab}
            tabs={[
              { key: 'submissions', label: `Recent Submissions (${quotes ? quotes.length : '…'})` },
              { key: 'quizzes', label: `Quizzes (${QUIZZES.length})` },
            ]}
          />
          <div className="pt-4">
            {tab === 'submissions' ? <RecentSubmissionsTable quotes={quotes} /> : <QuizzesTable rows={quizRows} />}
          </div>
        </>
      )}
    </div>
  );
}
