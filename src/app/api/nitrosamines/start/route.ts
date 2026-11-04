import { NextResponse, type NextRequest } from 'next/server';
import connectDB from '@/lib/db';
import NitrosaminesEntry from '@/models/NitrosaminesEntry';
import { getOrCreateNitrosaminesSession } from '@/models/NitrosaminesSession';
import { NITROSAMINES_QUESTIONS } from '@/lib/nitrosaminesQuiz';

// Public: start a new Nitrosamines quiz attempt. A new participant either joins
// the waiting room (if the host hasn't started yet) or goes straight to question 1 and works
// through the quiz at their own pace. If the host has already ended it, no entry is created
// (this used to leave a 0-score "completed" entry behind for every latecomer and route
// them into the results page as if they'd played).
export async function POST(req: NextRequest) {
  const { name } = await req.json();

  if (!name || typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ message: 'name is required' }, { status: 400 });
  }

  await connectDB();
  const session = await getOrCreateNitrosaminesSession();

  if (session.currentQuestion >= NITROSAMINES_QUESTIONS.length) {
    return NextResponse.json({ ended: true });
  }

  const entry = await NitrosaminesEntry.create({ name: name.trim() });

  if (session.currentQuestion < 0) {
    return NextResponse.json({ id: entry._id.toString(), waiting: true }, { status: 201 });
  }

  return NextResponse.json(
    { id: entry._id.toString(), currentQuestion: 0 },
    { status: 201 }
  );
}
