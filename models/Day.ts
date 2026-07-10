import mongoose, { Model, mongo } from "mongoose";

interface BaseBlock {
  _id: mongoose.ObjectId;
  type: "text" | "budget" | "location" | "image" | "stay";
  order: number;
}
interface TextBlock extends BaseBlock {
  type: "text";
  content: string;
}
interface BudgetBlock extends BaseBlock {
  type: "budget";
  amount: number;
  category: string;
  currency: string;
}
interface LocationBlock extends BaseBlock {
  type: "location";
  name: string;
  lat: number;
  lng: number;
}
type Block = TextBlock | BudgetBlock | LocationBlock;
interface IDay {
  date: Date;
  trip: mongoose.ObjectId;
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
