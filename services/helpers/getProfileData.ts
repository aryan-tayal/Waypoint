import User from "@/models/User";
import Trip from "@/models/Trip";
import Day from "@/models/Day";

import type { UserDTO } from "@/types/user";
import type { TripData, PopulatedOwner } from "@/types/trip";

import dbConnect from "@/lib/mongodb";
import { toUserDTO, toPopulatedTripDTO, toDayDTO } from "./returnDTO";

export const getProfileData = async (email: string) => {
  const data: {
    user: UserDTO | null;
    trips: TripData[];
  } = {
    user: null,
    trips: [],
  };
  await dbConnect();
  const user = await User.findOne({ email: email });

  if (!user) {
    throw new Error("User not found");
  }
  data.user = toUserDTO(user);
  const trips = (
    await Trip.find({ owner: user._id })
      .populate<{ owner: PopulatedOwner }>("owner")
      .limit(6)
  ).reverse();
  for (const trip of trips) {
    const days = await Day.find({ trip: trip._id });
    data.trips.push({
      ...toPopulatedTripDTO(trip),
      days: days.map((d) => toDayDTO(d)),
    });
  }
  return data;
};
