import dbConnect from "@/lib/mongodb";

import Trip from "@/models/Trip";
import User from "@/models/User";

import { auth } from "@/auth";
import getTrips from "@/services/helpers/getTrips";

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
  return await getTrips(user._id);
};
