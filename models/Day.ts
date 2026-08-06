import mongoose, { Model } from "mongoose";
import type Block from "@/types/block";

export interface IDay {
  date: Date;
  trip: mongoose.Types.ObjectId;
  blocks: Block[];
}

const TextBlockSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const BudgetBlockSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  },
);

const LocationBlockSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  {
    _id: false,
  },
);

const ImageBlockSchema = new mongoose.Schema(
  {
    images: [{ type: String, required: true }],
  },
  { _id: false },
);

const BlockSchema = new mongoose.Schema(
  {
    order: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
  },
  {
    discriminatorKey: "type",
    _id: false,
  },
);

const DaySchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  blocks: [BlockSchema],
  trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
});

const blocksPath = DaySchema.path(
  "blocks",
) as mongoose.Schema.Types.DocumentArray;

blocksPath.discriminator("text", TextBlockSchema);
blocksPath.discriminator("budget", BudgetBlockSchema);
blocksPath.discriminator("location", LocationBlockSchema);
blocksPath.discriminator("image", ImageBlockSchema);

const Day: Model<IDay> =
  mongoose.models.Day || mongoose.model<IDay>("Day", DaySchema);

export default Day;
