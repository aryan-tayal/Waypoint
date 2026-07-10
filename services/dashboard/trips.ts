import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";

export const getAllTrips = async () => {
  await dbConnect();
  const trips = await Trip.find();
  return trips;
};
