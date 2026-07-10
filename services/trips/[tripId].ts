import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";

export const getTrip = async (id: string) => {
  await dbConnect();
  const trip = await Trip.findById(id);
  console.log(trip);
  return trip;
};
