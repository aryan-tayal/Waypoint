import dbConnect from "@/lib/mongodb";

import User from "@/models/User";

import { auth } from "@/auth";
import getTrips from "@/services/helpers/getTrips";

export const getAllTrips = async () => {
  const session = await auth();
  if (!session) {
    throw new Error("User not found!");
  }
  await dbConnect();
  const user = await User.findById(session.user.id);
  if (!user) {
    throw new Error("User not found!");
  }
  return await getTrips(user._id);
};
