import User from "@/models/User";
import Trip from "@/models/Trip";
import Day from "@/models/Day";

import type { UserDTO } from "@/types/user";
import type { TripDTO } from "@/types/trip";
import type { DayDTO } from "@/types/day";
import type { IUser } from "@/models/User";
import type { ITrip } from "@/models/Trip";
import mongoose from "mongoose";

import dbConnect from "@/lib/mongodb";
import {
  toUserDTO,
  toTripDTO,
  toPopulatedTripDTO,
  toDayDTO,
} from "./returnDTO";

type PopulatedOwner = IUser & {
  _id: mongoose.Types.ObjectId;
};

interface TripData extends Omit<TripDTO, "owner"> {
  days: DayDTO[];
  ownerName: string;
  ownerImage: string;
  ownerId: string;
}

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
