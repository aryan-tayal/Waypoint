import mongoose from "mongoose";

import type { TripDTO, PopulatedOwner, TripData } from "@/types/trip";
import type { UserDTO } from "@/types/user";
import type { DayDTO } from "@/types/day";

import { HydratedDocument } from "mongoose";

import type { ITrip } from "@/models/Trip";
import type { IDay } from "@/models/Day";
import type { IUser } from "@/models/User";

type TripDocument = HydratedDocument<ITrip>;
type DayDocument = HydratedDocument<IDay>;
type UserDocument = HydratedDocument<IUser>;

type PopulatedTrip = Omit<ITrip, "owner"> & {
  _id: mongoose.Types.ObjectId;
  owner: PopulatedOwner;
};

export const toTripDTO = (trip: TripDocument): TripDTO => ({
  id: trip._id.toString(),
  title: trip.title,
  isPublic: trip.isPublic,
  startDate: trip.startDate.toDateString(),
  endDate: trip.endDate?.toDateString() ?? null,
  owner: trip.owner.toString(),
});
export const toPopulatedTripDTO = (
  trip: PopulatedTrip,
): Omit<TripData, "days"> => ({
  id: trip._id.toString(),
  title: trip.title,
  isPublic: trip.isPublic,
  startDate: trip.startDate.toDateString(),
  endDate: trip.endDate?.toDateString() ?? null,
  ownerName: trip.owner.name,
  ownerImage: trip.owner.image,
  ownerId: trip.owner._id.toString(),
});
export const toDayDTO = (day: DayDocument): DayDTO => ({
  id: day._id.toString(),
  date: day.date.toDateString(),
  trip: day._id.toString(),
  blocks: day.blocks,
});

export const toUserDTO = (user: UserDocument): UserDTO => ({
  id: user._id.toString(),
  name: user.name,
  bio: user.name,
  email: user.email,
  image: user.image,
  password: user.password,
  followers: user.followers.map((f) => f.toString()),
  following: user.following.map((f) => f.toString()),
  isPublic: user.isPublic,
  createdAt: user.createdAt.toDateString(),
  lastActive: user.createdAt.toISOString(),
  isActive: user.isActive,
});
