import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { redirect } from "next/navigation";
const getFollowers = async () => {
  const session = await auth();
  if (!session || !session.user) {
    redirect("/auth/login");
  }
  dbConnect();
  const user = await User.find({ email: session.user.email })
    .populate("followers")
    .lean();
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};
export default getFollowers;
