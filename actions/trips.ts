"use server";
import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";

interface TripFormData {
  title: string;
  start: string;
  end?: string;
  isPublic: boolean;
}

export async function createTrip(data: TripFormData) {
  try {
    console.log("hi");
    await dbConnect();
    const trip = await Trip.create(data);
    console.log("hi");
    if (!trip) {
      throw new Error("Error in creating new trip.");
    }
    return { id: trip._id.toString() };
  } catch (e) {
    throw new Error("Error in creating new trip.");
  }
}
