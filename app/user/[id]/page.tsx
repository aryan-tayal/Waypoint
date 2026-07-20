import { getUserProfile } from "@/services/user/[id]";
import FollowBtn from "./FollowBtn";
import { auth } from "@/auth";
interface UserProps {
  params: Promise<{ id: string }>;
}

const page = async ({ params }: UserProps) => {
  const { id } = await params;
  const session = await auth();
  const { user, trips } = await getUserProfile(id);
  if (!user) {
    throw new Error("User not found!");
  }
  return (
    <div>
      {user.name}
      {session?.user && (
        <FollowBtn
          id={id}
          currentId={session.user.id}
          isFollowing={user.followers.includes(session?.user.id.toString())}
        />
      )}
    </div>
  );
};
export default page;
