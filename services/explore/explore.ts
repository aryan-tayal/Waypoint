import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";

export const getExploreTrips = async () => {
  await dbConnect();
  const trips = await Trip.find({ isPublic: true });
  return trips;
};
