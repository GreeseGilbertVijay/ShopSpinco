import mongoose, { Schema, type Document, type Model } from 'mongoose';

export type NitrosaminesStatus = 'in-progress' | 'completed';

export interface NitrosaminesAnswer {
  question: number;
  selectedOption: number | null;
  correct: boolean;
  marks: number;
  timeTakenSeconds: number;
}

export interface INitrosaminesEntry extends Document {
  name: string;
  status: NitrosaminesStatus;
  answers: NitrosaminesAnswer[];
  totalScore: number;
  totalTimeSeconds: number;
  // Which live question index currentQuestionSeenAt was stamped for, and when this
  // participant's own client actually loaded it — not when the host advanced the
  // question globally, so a slow page load doesn't eat into their answer time.
  currentQuestionSeenFor: number | null;
  currentQuestionSeenAt: Date | null;
  startedAt: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const answerSchema = new Schema<NitrosaminesAnswer>(
  {
    question: { type: Number, required: true },
    selectedOption: { type: Number, default: null },
    correct: { type: Boolean, required: true },
    marks: { type: Number, required: true },
    timeTakenSeconds: { type: Number, required: true },
  },
  { _id: false }
);

const nitrosaminesEntrySchema = new Schema<INitrosaminesEntry>(
  {
    name: { type: String, required: true, trim: true },
    status: { type: String, enum: ['in-progress', 'completed'], default: 'in-progress' },
    answers: { type: [answerSchema], default: [] },
    totalScore: { type: Number, default: 0 },
    totalTimeSeconds: { type: Number, default: 0 },
    currentQuestionSeenFor: { type: Number, default: null },
    currentQuestionSeenAt: { type: Date, default: null },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

export default (mongoose.models.NitrosaminesEntry as Model<INitrosaminesEntry>) ||
  mongoose.model<INitrosaminesEntry>('NitrosaminesEntry', nitrosaminesEntrySchema);
