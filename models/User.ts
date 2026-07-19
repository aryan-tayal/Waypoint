import mongoose, { Model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  image: string;
  password: string | null;
  isPublic: boolean;
}

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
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
});

const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
export default User;
