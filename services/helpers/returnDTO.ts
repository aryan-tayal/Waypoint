import mongoose from "mongoose";

import type { TripDTO, PopulatedOwner, TripData } from "@/types/trip";
import type {
  PopulatedUserDTO,
  UserDTO,
  UserDocument,
  UserPopulated,
} from "@/types/user";
import type { DayDTO } from "@/types/day";

import { HydratedDocument } from "mongoose";

import type { ITrip } from "@/models/Trip";
import type { IDay } from "@/models/Day";
import { getImageUrl } from "@/lib/cloudinary";

type TripDocument = HydratedDocument<ITrip>;
type DayDocument = HydratedDocument<IDay>;

type PopulatedTrip = Omit<ITrip, "owner"> & {
  _id: mongoose.Types.ObjectId;
  owner: PopulatedOwner;
};

export const toTripDTO = (trip: TripDocument): TripDTO => ({
  id: trip._id.toString(),
  title: trip.title,
  bio: trip.bio,
  isPublic: trip.isPublic,
  startDate: trip.startDate.toDateString(),
  endDate: trip.endDate?.toDateString() ?? null,
  owner: trip.owner.toString(),
  coverImg: getImageUrl(trip.coverImg),
});
export const toPopulatedTripDTO = (
  trip: PopulatedTrip,
): Omit<TripData, "days"> => ({
  id: trip._id.toString(),
  title: trip.title,
  bio: trip.bio,
  isPublic: trip.isPublic,
  startDate: trip.startDate.toDateString(),
  endDate: trip.endDate?.toDateString() ?? null,
  coverImg: getImageUrl(trip.coverImg),
  ownerName: trip.owner.name,
  ownerImage: trip.owner.image,
  ownerId: trip.owner._id.toString(),
});
export const toDayDTO = (day: DayDocument): DayDTO => {
  const obj = day.toObject();
  return {
    id: obj._id.toString(),
    date: obj.date.toDateString(),
    trip: obj.trip.toString(),
    blocks: obj.blocks,
  };
};
export const toUserDTO = (user: UserDocument): UserDTO => ({
  id: user._id.toString(),
  name: user.name,
  bio: user.bio,
  email: user.email,
  image: user.image,
  password: user.password,
  followers: user.followers.map((f) => f.toString()),
  following: user.following.map((f) => f.toString()),
  isPublic: user.isPublic,
  createdAt: user.createdAt.toDateString(),
  lastActive: user.lastActive.toISOString(),
  isActive: user.isActive,
});
export const toPopulatedUserDTO = (user: UserPopulated): PopulatedUserDTO => ({
  id: user._id.toString(),
  name: user.name,
  bio: user.bio,
  email: user.email,
  image: user.image,
  password: user.password,
  followers: user.followers.map((f) => toUserDTO(f)),
  following: user.following.map((f) => toUserDTO(f)),
  isPublic: user.isPublic,
  createdAt: user.createdAt.toDateString(),
  lastActive: user.lastActive.toISOString(),
  isActive: user.isActive,
});
