import { NextResponse, type NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import NitrosaminesEntry from '@/models/NitrosaminesEntry';
import { AuthError, requireQuizHost } from '@/lib/auth';
import { NITROSAMINES_QUESTIONS } from '@/lib/nitrosaminesQuiz';

// Admin only: list all Nitrosamines quiz attempts (live submissions + leaderboard source)
export async function GET(req: NextRequest) {
  try {
    requireQuizHost(req);
    await connectDB();
    const entries = await NitrosaminesEntry.find().sort({ startedAt: -1 });
    return NextResponse.json({ entries, totalQuestions: NITROSAMINES_QUESTIONS.length });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    throw err;
  }
}
