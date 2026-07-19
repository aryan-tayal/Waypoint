import { auth } from "@/auth";
import User from "@/models/User";
import { getProfileData } from "../helpers/getProfileData";
import dbConnect from "@/lib/mongodb";

export const getUserProfile = async (id: string) => {
  const session = await auth();
  await dbConnect();
  const user = await User.findById(id);
  if (!user) {
    throw new Error("User not found!");
  }
  if (!(user.isPublic || session?.user === user)) {
    throw new Error("You are not authenticated to access this page.");
  }
  return await getProfileData(user.email);
};
