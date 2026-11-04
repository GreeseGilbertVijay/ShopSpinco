import mongoose, { Schema, type Document, type Model } from 'mongoose';

// Singleton: there is exactly one Nitrosamines quiz session, opened and closed
// from the admin dashboard. `currentQuestion` is the session's phase, not a shared question:
// -1 means the host hasn't started it yet (participants sit in a waiting room),
// NITROSAMINES_LIVE (0) means it's open and each participant works through the questions at
// their own pace (their position is their own answers.length), and N
// (NITROSAMINES_QUESTIONS.length) means the host has ended it.
const SINGLETON_KEY = 'nitrosamines';
export const NITROSAMINES_LIVE = 0;

export interface INitrosaminesSession extends Document {
  key: string;
  currentQuestion: number;
  currentQuestionStartedAt: Date;
}

const nitrosaminesSessionSchema = new Schema<INitrosaminesSession>(
  {
    key: { type: String, default: SINGLETON_KEY, unique: true },
    currentQuestion: { type: Number, default: -1 },
    currentQuestionStartedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const NitrosaminesSessionModel =
  (mongoose.models.NitrosaminesSession as Model<INitrosaminesSession>) ||
  mongoose.model<INitrosaminesSession>('NitrosaminesSession', nitrosaminesSessionSchema);

export async function getOrCreateNitrosaminesSession() {
  return NitrosaminesSessionModel.findOneAndUpdate(
    { key: SINGLETON_KEY },
    { $setOnInsert: { key: SINGLETON_KEY, currentQuestion: -1, currentQuestionStartedAt: new Date() } },
    { new: true, upsert: true }
  );
}

export default NitrosaminesSessionModel;
