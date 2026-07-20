import { auth } from "@/auth";
import { getProfileData } from "../helpers/getProfileData";
import getFollowingTrips from "../helpers/getFollowingTrips";

const getDashboardData = async () => {
  const session = await auth();
  if (!session || !session.user || !session.user.email) {
    throw new Error("User not found");
  }
  return {
    ...(await getProfileData(session.user.email)),
    followingTrips: await getFollowingTrips(session.user.id, 6),
  };
};

export default getDashboardData;
