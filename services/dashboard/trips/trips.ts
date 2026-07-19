import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";
import User from "@/models/User";
import type { TripDTO } from "@/types/trip";

import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const getAllTrips = async () => {
  const session = await auth();
  if (!session) {
    redirect("/auth/login");
  }
  await dbConnect();
  const user = await User.findOne({ email: session.user.email }).lean();
  if (!user) {
    throw new Error("User not found.");
  }
  const trips = await Trip.find({ owner: user._id });
  return trips.map((t) => ({
    id: t._id.toString(),
    title: t.title,
    startDate: t.startDate.toDateString(),
    endDate: t.endDate.toDateString(),
    isPublic: t.isPublic,
  }));
};
