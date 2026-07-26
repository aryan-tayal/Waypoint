import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Trip from "@/models/Trip";

import type { PopulatedOwner } from "@/types/trip";

import { toPopulatedTripDTO } from "./returnDTO";

const getFollowingTrips = async (id: string, limit?: number) => {
  await dbConnect();
  const user = await User.findById(id).select("following").lean();
  const query = Trip.find({
    owner: { $in: user?.following },
    isPublic: true,
  })
    .sort({ createdAt: -1 })
    .populate<{ owner: PopulatedOwner }>("owner");
  if (limit) {
    query.limit(limit);
  }
  const trips = await query;
  return trips.map((trip) => toPopulatedTripDTO(trip));
};
export default getFollowingTrips;
