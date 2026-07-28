import getInteractions from "@/services/dashboard/user-interactions/interactions";
import UserCard from "../components/UserCard";

const page = async () => {
  const data = await getInteractions();
  return (
    <div>
      <h1>Following</h1>
      {data.following.map((f) => (
        <UserCard
          image={f.image}
          name={f.name}
          id={f.id}
          visibility={f.isPublic}
          key={f.id}
        />
      ))}
    </div>
  );
};

export default page;
