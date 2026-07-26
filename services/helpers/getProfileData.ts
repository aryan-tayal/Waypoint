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
import { toUserDTO } from "./returnDTO";

type PopulatedOwner = IUser & {
  _id: mongoose.Types.ObjectId;
};

type PopulatedTrip = Omit<ITrip, "owner"> & {
  _id: mongoose.Types.ObjectId;
  owner: PopulatedOwner;
};

interface TripData extends TripDTO {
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
      .lean<PopulatedTrip[]>()
      .limit(6)
  ).reverse();
  for (const trip of trips) {
    const days = await Day.find({ trip: trip._id });
    data.trips.push({
      id: trip._id.toString(),
      title: trip.title,
      isPublic: trip.isPublic,
      startDate: trip.startDate.toDateString(),
      endDate: trip.endDate?.toDateString() ?? null,
      days: days.map((d) => ({
        id: d._id.toString(),
        date: d.date.toDateString(),
        trip: trip._id.toString(),
        blocks: d.blocks,
      })),
      ownerName: trip.owner.name,
      ownerImage: trip.owner.image,
      ownerId: trip.owner._id.toString(),
    });
  }
  return data;
};
