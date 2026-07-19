interface TripProps {
  params: Promise<{ id: string }>;
}

const page = async ({ params }: TripProps) => {
  const { id } = await params;
  return <div>{id}</div>;
};
export default page;
