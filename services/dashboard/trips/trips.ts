import dbConnect from "@/lib/mongodb";

import Trip from "@/models/Trip";
import User from "@/models/User";

import { auth } from "@/auth";

export const getAllTrips = async (id: string) => {
  const session = await auth();
  await dbConnect();
  const user = await User.findById(id);
  if (!user) {
    throw new Error("User not found!");
  }
  if (!(user.isPublic || session?.user === user)) {
    throw new Error("You are not authenticated to access this page.");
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
