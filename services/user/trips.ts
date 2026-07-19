import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";
import User from "@/models/User";

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import getTrips from "../helpers/getTrips";

export const getUserTrips = async () => {
  const session = await auth();
  if (!session) {
    redirect("/auth/login");
  }
  await dbConnect();
  const user = await User.findOne({ email: session.user.email }).lean();
  if (!user) {
    throw new Error("User not found.");
  }
  return await getTrips(user._id);
};
