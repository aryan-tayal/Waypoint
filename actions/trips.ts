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
  await dbConnect();
  await Trip.create(data);
}
