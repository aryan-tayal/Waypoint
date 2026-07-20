"use server";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export const toggleFollow = async (userId: string, currentUserId: string) => {
  await dbConnect();
  const user = await User.findById(userId);
  const currentUser = await User.findById(currentUserId);
  if (!user || !currentUser) {
    throw new Error("User not found!");
  }
  const isFollowing = user.followers.some((id) => id.equals(currentUser._id));
  if (isFollowing) {
    user.followers = user.followers.filter((id) => !id.equals(currentUser._id));
    currentUser.following = currentUser.following.filter(
      (id) => !id.equals(user._id),
    );
  } else {
    user.followers.push(currentUser._id);
    currentUser.following.push(user._id);
  }
  await Promise.all([user.save(), currentUser.save()]);
  return !isFollowing;
};
