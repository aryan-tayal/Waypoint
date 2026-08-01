import mongoose, { Model } from "mongoose";

export interface ITrip {
  isPublic: boolean;
  title: string;
  bio: string;
  startDate: Date;
  endDate: Date;
  coverImg: string;
  owner: mongoose.Types.ObjectId;
}

const TripSchema = new mongoose.Schema({
  isPublic: {
    type: Boolean,
  },
  title: {
    type: String,
    required: true,
  },
  bio: {
    type: String,
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
  },
  coverImg: {
    type: String,
    required: true,
  },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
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
