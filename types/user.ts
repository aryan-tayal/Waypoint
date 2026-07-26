import type { IUser } from "@/models";
import { HydratedDocument } from "mongoose";

export interface UserDTO {
  id: string;
  name: string;
  bio: string;
  email: string;
  image: string;
  password: string | null;
  isPublic: boolean;
  followers: string[];
  following: string[];
  createdAt: string;
  lastActive: string;
  isActive: boolean;
}
export interface PopulatedUserDTO extends Omit<
  UserDTO,
  "followers" | "following"
> {
  followers: UserDTO[];
  following: UserDTO[];
}

export type UserDocument = HydratedDocument<IUser>;

export type UserPopulated = Omit<UserDocument, "followers" | "following"> & {
  followers: UserDocument[];
  following: UserDocument[];
};
