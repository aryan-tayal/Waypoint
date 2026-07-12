import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import "@/models/index";
import Trip from "@/models/Trip";
export const getTrip = async (id: string) => {
  try {
    await dbConnect();
    console.log(mongoose.modelNames());
    const trip = await Trip.findById(id).populate("days");
    if (!trip) {
      throw new Error("Could not find trip");
    }
    return trip;
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
    }
  }
};
export const deleteTrip = async (id: string) => {
  try {
    await dbConnect();
    await Trip.findByIdAndDelete(id);
    return true;
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
    }
  }
};
