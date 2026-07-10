import mongoose, { Model } from "mongoose";

interface ITrip {
  isPublic: boolean;
  title: string;
  startDate: string;
  endDate: string;
}

const TripSchema = new mongoose.Schema({
  isPublic: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
  },
  endDate: {
    type: Date,
  },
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
