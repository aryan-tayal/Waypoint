import { getUserTrips } from "@/services/user/trips";

interface UserProps {
  params: Promise<{ id: string }>;
}

const page = async ({ params }: UserProps) => {
  const { id } = await params;
  const data = await getUserTrips();
  console.log(data);
  return <div>trips {id}</div>;
};

export default page;
