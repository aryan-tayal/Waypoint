import dbConnect from "@/lib/mongodb";

import { TripData } from "@/types/trip";
import { PopulatedOwner } from "@/types/trip";

import Trip from "@/models/Trip";
import Day from "@/models/Day";
import { toDayDTO, toPopulatedTripDTO } from "../helpers/returnDTO";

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
