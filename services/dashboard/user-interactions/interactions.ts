import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { toPopulatedUserDTO } from "@/services/helpers/returnDTO";
import { UserPopulated } from "@/types/user";
import { redirect } from "next/navigation";
const getInteractions = async () => {
  const session = await auth();
  if (!session || !session.user) {
    redirect("/auth/login");
  }
  dbConnect();
  const user = await User.findById(session.user.id).populate<UserPopulated>([
    "followers",
    "following",
  ]);
  if (!user) {
    throw new Error("User not found");
  }
  return toPopulatedUserDTO(user);
};
export default getInteractions;
