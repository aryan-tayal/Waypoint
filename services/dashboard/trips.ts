import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";

import { auth } from "@/auth";
import { redirect } from "next/navigation";

export const getAllTrips = async () => {
  const session = await auth();
  if (!session) {
    redirect("/auth/login");
  }
  await dbConnect();
  const trips = await Trip.find({ user: session.user });
  return trips;
};
