import getFollowingTrips from "@/services/helpers/getFollowingTrips";
import { auth } from "@/auth";

const page = async () => {
  const session = await auth();
  if (!session?.user) {
    throw new Error("User not found!");
  }
  const trips = await getFollowingTrips(session.user.id);
  console.log(trips);
  return <div>Following Trips</div>;
};

export default page;
