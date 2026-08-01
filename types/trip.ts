import { DayDTO } from "./day";
import mongoose from "mongoose";
import { IUser } from "@/models";

export interface TripDTO {
  id: string;
  title: string;
  isPublic: boolean;
  startDate: string;
  endDate: string | null;
  bio: string;
  owner: string;
  coverImg: string;
}
export interface TripData extends Omit<TripDTO, "owner"> {
  days: DayDTO[];
  ownerName: string;
  ownerImage: string;
  ownerId: string;
}
export type PopulatedOwner = IUser & {
  _id: mongoose.Types.ObjectId;
};
