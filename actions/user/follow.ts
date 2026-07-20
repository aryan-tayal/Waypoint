"use server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export const addFollower = async (id: string) => {
  const session = await auth();
  if (!session?.user) {
    throw new Error("User not found!");
  }
  await dbConnect();
  const user = await User.findById(id);
  const currentUser = await User.findOne({ email: session.user.email });
  if (!user || !currentUser) {
    throw new Error("User not found!");
  }
  if (
    !user.followers.includes(currentUser._id) &&
    !user.following.includes(user._id)
  ) {
    user.followers.push(currentUser._id);
    currentUser.following.push(user._id);
    await user.save();
    await currentUser.save();
  }
};
