import ExcelJS from 'exceljs';
import type { CytivaScorecard } from '@/lib/api';
import { COMPETENCY_LEVELS, SCORECARD_CATEGORIES } from '@/lib/cytivaScorecard';

const TITLE = 'OpEx FoS Competency Scorecard';
const QUIZ = 'Cytiva Product Category Quiz';
const HEADER_FILL: ExcelJS.Fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF008F88' } };

const levelText = (level: string | null) => level ?? 'In progress';
const bandsText = COMPETENCY_LEVELS.map((l) => `${l.label}: ${l.min}%+`).join('   |   ');

function styleHeader(row: ExcelJS.Row) {
  row.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = HEADER_FILL;
    cell.alignment = { wrapText: true, vertical: 'middle' };
  });
}

// Excel limits sheet names to 31 characters and forbids some; the rank keeps them unique.
function sheetName(card: CytivaScorecard) {
  return `${card.rank}. ${card.name.replace(/[*?:\\/[\]]/g, ' ')}`.slice(0, 31).replace(/['\s]+$/, '');
}

function addSummary(workbook: ExcelJS.Workbook, cards: CytivaScorecard[]) {
  const sheet = workbook.addWorksheet('Summary', { views: [{ state: 'frozen', xSplit: 2, ySplit: 4 }] });
  sheet.addRow([TITLE]).font = { bold: true, size: 14 };
  sheet.addRow([`${QUIZ} - ${cards.length} participants`]);
  sheet.addRow([bandsText]);
  styleHeader(
    sheet.addRow([
      'Rank', 'Name', ...SCORECARD_CATEGORIES, 'Questions Answered', 'Correct', 'Score', 'Overall %', 'Competency Level', 'Total Time (s)',
    ])
  );
  for (const card of cards) {
    const row = sheet.addRow([
      card.rank,
      card.name,
      ...card.categories.map((c) => c.percent / 100),
      `${card.answered} / ${card.total}`,
      card.correct,
      card.score,
      card.percent / 100,
      levelText(card.level),
      card.totalTimeSeconds,
    ]);
    card.categories.forEach((_, i) => (row.getCell(3 + i).numFmt = '0%'));
    row.getCell(3 + card.categories.length + 3).numFmt = '0%';
  }
  sheet.columns.forEach((column, i) => (column.width = i === 0 ? 8 : i === 1 ? 26 : 17));
}

function addIndividual(workbook: ExcelJS.Workbook, card: CytivaScorecard) {
  const sheet = workbook.addWorksheet(sheetName(card), {
    pageSetup: { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 1 },
  });
  sheet.columns = [{ width: 32 }, { width: 14 }, { width: 14 }, { width: 14 }, { width: 14 }, { width: 22 }];
  sheet.addRow([TITLE]).font = { bold: true, size: 14 };
  sheet.addRow([QUIZ]);
  sheet.addRow([]);
  const details: [string, string | number][] = [
    ['Participant', card.name],
    ['Rank', card.rank],
    ['Score', `${card.score} / ${card.maxScore}`],
    ['Overall', `${card.percent}%`],
    ['Competency Level', levelText(card.level)],
    ['Total Time (s)', card.totalTimeSeconds],
  ];
  for (const detail of details) sheet.addRow(detail).getCell(1).font = { bold: true };
  sheet.addRow([]);
  styleHeader(sheet.addRow(['Competency Area', 'Questions', 'Answered', 'Correct', 'Score %', 'Level']));
  for (const c of card.categories) {
    sheet.addRow([c.category, c.total, c.answered, c.correct, c.percent / 100, levelText(c.level)]).getCell(5).numFmt = '0%';
  }
  const total = sheet.addRow(['Overall', card.total, card.answered, card.correct, card.percent / 100, levelText(card.level)]);
  total.font = { bold: true };
  total.getCell(5).numFmt = '0%';
  sheet.addRow([]);
  sheet.addRow([bandsText]);
}

export function buildScorecardWorkbook(cards: CytivaScorecard[], includeSummary: boolean) {
  const workbook = new ExcelJS.Workbook();
  if (includeSummary) addSummary(workbook, cards);
  for (const card of cards) addIndividual(workbook, card);
  return workbook;
}
