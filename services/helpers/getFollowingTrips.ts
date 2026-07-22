import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Trip from "@/models/Trip";

import type { IUser } from "@/models/User";
import type { ITrip } from "@/models/Trip";

import mongoose from "mongoose";

type PopulatedOwner = IUser & {
  _id: mongoose.Types.ObjectId;
};

type PopulatedTrip = Omit<ITrip, "owner"> & {
  _id: mongoose.Types.ObjectId;
  owner: PopulatedOwner;
};

const getFollowingTrips = async (id: string, limit?: number) => {
  await dbConnect();
  const user = await User.findById(id).select("following").lean();
  const query = Trip.find({
    owner: { $in: user?.following },
    isPublic: true,
  })
    .sort({ createdAt: -1 })
    .populate<{ owner: PopulatedOwner }>("owner")
    .lean<PopulatedTrip[]>();
  if (limit) {
    query.limit(limit);
  }
  const trips = await query;
  return trips.map((trip) => ({
    id: trip._id.toString(),
    title: trip.title,
    isPublic: trip.isPublic,
    startDate: trip.startDate.toDateString(),
    endDate: trip.endDate?.toDateString() ?? null,
    ownerName: trip.owner.name,
    ownerImage: trip.owner.image,
    ownerId: trip.owner._id.toString(),
  }));
};
export default getFollowingTrips;
