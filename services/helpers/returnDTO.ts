import mongoose from "mongoose";

import { TripDTO } from "@/types/trip";
import { UserDTO } from "@/types/user";
import { DayDTO } from "@/types/day";

import { HydratedDocument } from "mongoose";
import { ITrip } from "@/models/Trip";
import { IDay } from "@/models/Day";
import { IUser } from "@/models/User";

type TripDocument = HydratedDocument<ITrip>;
type DayDocument = HydratedDocument<IDay>;
type UserDocument = HydratedDocument<IUser>;

type PopulatedOwner = IUser & {
  _id: mongoose.Types.ObjectId;
};

type PopulatedTrip = Omit<ITrip, "owner"> & {
  _id: mongoose.Types.ObjectId;
  owner: PopulatedOwner;
};

interface TripData extends Omit<TripDTO, "owner"> {
  ownerName: string;
  ownerImage: string;
  ownerId: string;
}

export const toTripDTO = (trip: TripDocument): TripDTO => ({
  id: trip._id.toString(),
  title: trip.title,
  isPublic: trip.isPublic,
  startDate: trip.startDate.toDateString(),
  endDate: trip.endDate?.toDateString() ?? null,
  owner: trip.owner.toString(),
});
export const toPopulatedTripDTO = (trip: PopulatedTrip): TripData => ({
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
