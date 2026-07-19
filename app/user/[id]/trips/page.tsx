interface UserProps {
  params: Promise<{ id: string }>;
}

const page = async ({ params }: UserProps) => {
  const { id } = await params;
  return <div>trips {id}</div>;
};

export default page;
