import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Trip from "@/models/Trip";

const getFollowingTrips = async (id: string, limit?: number) => {
  await dbConnect();
  const user = await User.findById(id).select("following").lean();
  const query = Trip.find({
    owner: { $in: user?.following },
    isPublic: true,
  }).sort({ createdAt: -1 });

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
    owner: trip.owner.toString(),
  }));
};
export default getFollowingTrips;
