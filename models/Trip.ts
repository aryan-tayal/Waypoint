import mongoose, { Model } from "mongoose";

interface ITrip {
  isPublic: boolean;
  title: string;
  startDate: Date;
  endDate: Date;
  days: mongoose.ObjectId[];
}

const TripSchema = new mongoose.Schema({
  isPublic: {
    type: Boolean,
  },
  title: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
  },
  days: [{ type: mongoose.Schema.Types.ObjectId, ref: "Day" }],
});

const Trip: Model<ITrip> =
  mongoose.models.Trip || mongoose.model<ITrip>("Trip", TripSchema);

export default Trip;

// User
// ├── profile
// ├── followers
// └── following

// Trip
// ├── owner
// ├── visibility
// ├── title
// ├── startDate
// ├── endDate
// └── coverImage

// Day
// ├── trip
// ├── date
// └── order

// Activity
// ├── day
// ├── type
// ├── location
// ├── photos
// ├── budget
// └── notes
