import dbConnect from "@/lib/mongodb";
import mongoose from "mongoose";

import { UserDTO } from "@/types/user";
import { TripDTO } from "@/types/trip";
import { DayDTO } from "@/types/day";
import { ITrip } from "@/models/Trip";
import { IUser } from "@/models/User";

import Trip from "@/models/Trip";
import Day from "@/models/Day";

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

export const getExploreTrips = async () => {
  await dbConnect();
  const data: TripData[] = [];
  await dbConnect();
  const trips = (
    await Trip.find({ isPublic: true })
      .populate<{ owner: PopulatedOwner }>("owner")
      .lean<PopulatedTrip[]>()
  ).reverse();
  console.log(trips);
  for (const trip of trips) {
    const days = await Day.find({ trip: trip._id });
    data.push({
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
