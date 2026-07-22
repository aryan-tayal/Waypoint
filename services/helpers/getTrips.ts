import Trip from "@/models/Trip";
import dbConnect from "@/lib/mongodb";
import mongoose from "mongoose";

const getTrips = async (id: mongoose.Types.ObjectId) => {
  await dbConnect();
  const trips = await Trip.find({ owner: id }).populate("owner").lean();
  return trips.map((t) => ({
    id: t._id.toString(),
    title: t.title,
    startDate: t.startDate.toDateString(),
    endDate: t.endDate.toDateString(),
    isPublic: t.isPublic,
  }));
};
export default getTrips;
