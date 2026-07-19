import getFollowers from "@/services/dashboard/user-interactions/followers";

const page = async () => {
  const followers = await getFollowers();
  console.log(followers);
  return <div>Followers</div>;
};

export default page;
