import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

const getProfile = async () => {
  const session = await auth();
  if (!session || !session.user) {
    throw new Error("User not found!");
  }
  await dbConnect();
  const user = await User.findById(session.user.id).lean();
  if (!user) {
    throw new Error("User not found!");
  }
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    image: user.image,
    password: user.password,
    isPublic: user.isPublic,
  };
};

export default getProfile;
