import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { toUserDTO } from "@/services/helpers/returnDTO";

const getProfile = async () => {
  const session = await auth();
  if (!session || !session.user) {
    throw new Error("User not found!");
  }
  await dbConnect();
  const user = await User.findById(session.user.id);
  if (!user) {
    throw new Error("User not found!");
  }
  return toUserDTO(user);
};

export default getProfile;
