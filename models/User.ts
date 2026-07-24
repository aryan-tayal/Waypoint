import mongoose, { Model } from "mongoose";

export interface IUser {
  name: string;
  bio: string;
  email: string;
  image: string;
  password: string | null;
  isPublic: boolean;
  followers: mongoose.Types.ObjectId[];
  following: mongoose.Types.ObjectId[];
  lastActive: Date;
  isActive: boolean;
  createdAt: Date;
}

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: String,
  email: {
    type: String,
    unique: true,
    required: true,
  },
  image: String,
  password: {
    type: String,
    default: null,
  },
  isPublic: {
    type: Boolean,
    default: true,
  },
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  lastActive: {
    type: Date,
    default: Date.now(),
  },
  isActive: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
