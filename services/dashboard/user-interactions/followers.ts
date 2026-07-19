import { auth } from "@/auth";
import User from "@/models/User";
import { redirect } from "next/navigation";
const getFollowers = async () => {
  const session = await auth();
  if (!session || !session.user) {
    redirect("/auth/login");
  }
  const user = await User.find({ email: session.user.email })
    .populate("followers")
    .lean();
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};
export default getFollowers;
