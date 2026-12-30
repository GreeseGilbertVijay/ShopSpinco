import { NextResponse, type NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import CytivaDayEntry from '@/models/CytivaDayEntry';
import { AuthError, requireQuizHost } from '@/lib/auth';
import { buildScorecards } from '@/lib/cytivaScorecard';
import { buildScorecardWorkbook } from '@/lib/cytivaScorecardWorkbook';

// Admin only: download the OpEx FoS Competency Scorecard as Excel. Without ?id= it has a
// summary plus one sheet per participant; with ?id= it has just that participant's sheet.
export async function GET(req: NextRequest) {
  try {
    requireQuizHost(req);
    await connectDB();

    const id = req.nextUrl.searchParams.get('id');
    const { scorecards } = buildScorecards(await CytivaDayEntry.find());
    const selected = id ? scorecards.filter((c) => c.id === id) : scorecards;
    if (selected.length === 0) {
      return NextResponse.json({ message: 'No scorecard found' }, { status: 404 });
    }

    const buffer = await buildScorecardWorkbook(selected, !id).xlsx.writeBuffer();
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="opex-fos-competency-scorecard.xlsx"',
      },
    });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    throw err;
  }
}
