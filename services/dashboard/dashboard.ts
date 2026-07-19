import { auth } from "@/auth";
import { getProfileData } from "../helpers/getProfileData";

const getDashboardData = async () => {
  const session = await auth();
  if (!session || !session.user || !session.user.email) {
    throw new Error("User not found");
  }
  return await getProfileData(session.user.email);
};

export default getDashboardData;
