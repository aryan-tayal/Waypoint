import User from "@/models/User";
import Trip from "@/models/Trip";
import Day from "@/models/Day";

import type { UserDTO } from "@/types/user";
import type { TripDTO } from "@/types/trip";
import type { DayDTO } from "@/types/day";

import dbConnect from "@/lib/mongodb";

interface TripData extends TripDTO {
  days: DayDTO[];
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
  data.user = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    password: user.password,
    image: user.image,
    isPublic: user.isPublic,
    followers: user.followers.map((i) => i.toString()),
    following: user.following.map((i) => i.toString()),
  };
  const trips = (await Trip.find({ owner: user._id })).reverse().slice(0, 7);
  for (const trip of trips) {
    const days = await Day.find({ trip: trip._id });
    data.trips.push({
      id: trip._id.toString(),
      title: trip.title,
      isPublic: trip.isPublic,
      startDate: trip.startDate.toDateString(),
      endDate: trip.endDate.toDateString(),
      days: days.map((d) => ({
        id: d._id.toString(),
        date: d.date.toDateString(),
        trip: trip.id.toString(),
        blocks: d.blocks,
      })),
    });
  }
  return data;
};
