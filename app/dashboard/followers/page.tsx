import getFollowers from "@/services/dashboard/user-interactions/followers";
import UserCard from "../components/UserCard";

const page = async () => {
  const followers = await getFollowers();
  return (
    <div>
      <h1>Followers</h1>
      {followers.map((f) => (
        <UserCard
          image={f.image}
          name={f.name}
          id={f._id.toString()}
          visibility={f.isPublic}
          key={f._id.toString()}
        />
      ))}
    </div>
  );
};

export default page;
