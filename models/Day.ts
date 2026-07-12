import mongoose, { Model } from "mongoose";
import type Block from "@/types/block";

export interface IDay {
  date: Date;
  trip: mongoose.Types.ObjectId;
  blocks: Block[];
}

const BlockSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ["text", "budget", "location"],
  },
  order: {
    type: Number,
    required: true,
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true,
  },
});

const DaySchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  blocks: [BlockSchema],
  trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
});

const Day: Model<IDay> =
  mongoose.models.Day || mongoose.model<IDay>("Day", DaySchema);

export default Day;
