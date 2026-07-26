import dbConnect from "@/lib/mongodb";
import mongoose from "mongoose";

import { TripDTO } from "@/types/trip";
import { DayDTO } from "@/types/day";
import { IUser } from "@/models/User";

import Trip from "@/models/Trip";
import Day from "@/models/Day";
import { toDayDTO, toPopulatedTripDTO } from "../helpers/returnDTO";

type PopulatedOwner = IUser & {
  _id: mongoose.Types.ObjectId;
};

interface TripData extends Omit<TripDTO, "owner"> {
  days: DayDTO[];
  ownerName: string;
  ownerImage: string;
  ownerId: string;
}

export const getExploreTrips = async () => {
  await dbConnect();
  const data: TripData[] = [];
  await dbConnect();
  const trips = (
    await Trip.find({ isPublic: true }).populate<{ owner: PopulatedOwner }>(
      "owner",
    )
  ).reverse();
  for (const trip of trips) {
    const days = await Day.find({ trip: trip._id });
    data.push({
      ...toPopulatedTripDTO(trip),
      days: days.map((d) => toDayDTO(d)),
    });
  }
  return data;
};
