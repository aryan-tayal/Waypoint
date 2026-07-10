interface TripProps {
  params: Promise<{ tripId: string }>;
}
const Trip = async ({ params }: TripProps) => {
  const { tripId } = await params;
  return <div>Trip # {tripId}</div>;
};

export default Trip;
