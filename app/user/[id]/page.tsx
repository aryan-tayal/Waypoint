import { getUserProfile } from "@/services/user/[id]";

interface TripProps {
  params: Promise<{ id: string }>;
}

const page = async ({ params }: TripProps) => {
  const { id } = await params;
  const data = await getUserProfile(id);
  console.log(data);
  return <div>{id}</div>;
};
export default page;
