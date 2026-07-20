import { getUserProfile } from "@/services/user/[id]";
import FollowBtn from "./FollowBtn";

interface UserProps {
  params: Promise<{ id: string }>;
}

const page = async ({ params }: UserProps) => {
  const { id } = await params;
  const data = await getUserProfile(id);
  return (
    <div>
      {id}
      <FollowBtn id={id} />
    </div>
  );
};
export default page;
