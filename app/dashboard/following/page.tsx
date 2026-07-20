import getFollowing from "@/services/dashboard/user-interactions/following";

const page = async () => {
  const following = await getFollowing();
  console.log(following);
  return <div>Following</div>;
};

export default page;
