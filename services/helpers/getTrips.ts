import Trip from "@/models/Trip";
import dbConnect from "@/lib/mongodb";
import mongoose from "mongoose";
import { toTripDTO } from "./returnDTO";

const getTrips = async (id: mongoose.Types.ObjectId) => {
  await dbConnect();
  const trips = await Trip.find({ owner: id }).populate("owner");
  return trips.map((t) => toTripDTO(t));
};
export default getTrips;
