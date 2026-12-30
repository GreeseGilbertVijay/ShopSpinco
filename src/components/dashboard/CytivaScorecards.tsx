'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ApiError, exportCytivaScorecards, type CytivaScorecard } from '@/lib/api';
import { TableContainer, Table, Thead, Th, Tr, Td } from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { buttonClasses } from '@/components/ui/Button';

function LevelBadge({ level }: { level: string | null }) {
  const tone = level === 'Proficient' ? 'success' : level === 'Competent' ? 'accent' : level ? 'danger' : 'neutral';
  return <Badge tone={tone} className="whitespace-nowrap">{level ?? 'In progress'}</Badge>;
}

export default function CytivaScorecards({ scorecards, excluded }: { scorecards: CytivaScorecard[]; excluded: number }) {
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const open = scorecards.find((c) => c.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenId(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId]);

  async function download(card?: CytivaScorecard) {
    setDownloading(true);
    try {
      const url = URL.createObjectURL(await exportCytivaScorecards(card?.id));
      const link = document.createElement('a');
      link.href = url;
      link.download = card ? `OpEx FoS Competency Scorecard - ${card.name}.xlsx` : 'OpEx FoS Competency Scorecard.xlsx';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        router.replace('/login');
        return;
      }
      window.alert((err as Error).message);
    } finally {
      setDownloading(false);
    }
  }

  const excludedNote = excluded > 0 && (
    <p className="text-sm text-gray-500 mb-4">
      {excluded} {excluded === 1 ? 'entry' : 'entries'} from an earlier question set {excluded === 1 ? 'is' : 'are'} not included.
    </p>
  );

  if (scorecards.length === 0) {
    return (
      <>
        {excludedNote}
        <EmptyState title="No scorecards yet" description="A scorecard appears here for each participant who joins the quiz." />
      </>
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-lg font-bold text-gray-900!">OpEx FoS Competency Scorecard</h2>
        <button type="button" className={buttonClasses()} onClick={() => download()} disabled={downloading}>
          {downloading ? 'Downloading...' : 'Download All Scorecards'}
        </button>
      </div>
      {excludedNote}

      <TableContainer>
        <Table>
          <Thead>
            <tr>
              {['Rank', 'Name', ...scorecards[0].categories.map((c) => c.category), 'Overall', 'Level', 'Scorecard'].map((h) => (
                <Th key={h}>{h}</Th>
              ))}
            </tr>
          </Thead>
          <tbody>
            {scorecards.map((card) => (
              <Tr key={card.id}>
                <Td className="font-semibold text-gray-900">{card.rank}</Td>
                <Td className="font-medium text-gray-900">{card.name}</Td>
                {card.categories.map((c) => (
                  <Td key={c.category} className="tabular-nums">{c.percent}%</Td>
                ))}
                <Td className="font-semibold tabular-nums text-gray-900">{card.percent}%</Td>
                <Td><LevelBadge level={card.level} /></Td>
                <Td>
                  <button type="button" className={buttonClasses({ variant: 'secondary', size: 'sm' })} onClick={() => setOpenId(card.id)}>
                    View
                  </button>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </TableContainer>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/50 backdrop-blur-sm px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scorecard-title"
          onClick={() => setOpenId(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 text-left shadow-lifted border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">OpEx FoS Competency Scorecard</p>
            <h2 id="scorecard-title" className="text-lg font-bold text-gray-900!">{open.name}</h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 mb-4 text-sm text-gray-600">
              <span>Rank {open.rank} of {scorecards.length}</span>
              <span>Score {open.score} / {open.maxScore} ({open.percent}%)</span>
              <span>Answered {open.answered} / {open.total}</span>
              <span>Time {open.totalTimeSeconds}s</span>
              <LevelBadge level={open.level} />
            </div>
            <TableContainer>
              <Table>
                <Thead>
                  <tr>
                    {['Competency Area', 'Correct', 'Score', 'Level'].map((h) => (
                      <Th key={h}>{h}</Th>
                    ))}
                  </tr>
                </Thead>
                <tbody>
                  {open.categories.map((c) => (
                    <Tr key={c.category}>
                      <Td className="font-medium text-gray-900">{c.category}</Td>
                      <Td className="tabular-nums">{c.correct} / {c.total}</Td>
                      <Td className="tabular-nums">{c.percent}%</Td>
                      <Td><LevelBadge level={c.level} /></Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </TableContainer>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" className={buttonClasses({ variant: 'secondary' })} onClick={() => setOpenId(null)}>
                Close
              </button>
              <button type="button" className={buttonClasses()} onClick={() => download(open)} disabled={downloading}>
                {downloading ? 'Downloading...' : 'Download Excel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
