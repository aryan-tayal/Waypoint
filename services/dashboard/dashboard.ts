import { auth } from "@/auth";
import User from "@/models/User";
import Trip from "@/models/Trip";
import Day from "@/models/Day";
import type { TripDTO } from "@/types/trip";
import type { DayDTO } from "@/types/day";
import type { UserDTO } from "@/types/user";
import dbConnect from "@/lib/mongodb";

interface TripData extends TripDTO {
  days: DayDTO[];
}

const getDashboardData = async () => {
  const data: {
    user: UserDTO | null;
    trips: TripData[];
  } = {
    user: null,
    trips: [],
  };
  const session = await auth();
  if (!session || !session.user) {
    throw new Error("User not found");
  }
  const user = await User.findOne({ email: session.user.email });

  if (!user) {
    throw new Error("User not found");
  }
  await dbConnect();
  data.user = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    password: user.password,
    image: user.image,
  };
  const trips = (await Trip.find({ owner: user._id })).reverse().slice(0, 7);
  for (const trip of trips) {
    const days = await Day.find({ trip: trip._id });
    data.trips.push({
      id: trip._id.toString(),
      title: trip.title,
      isPublic: trip.isPublic,
      startDate: trip.startDate.toDateString(),
      endDate: trip.endDate.toDateString(),
      days: days.map((d) => ({
        id: d._id.toString(),
        date: d.date.toDateString(),
        trip: trip.id.toString(),
        blocks: d.blocks,
      })),
    });
  }
  return data;
};

export default getDashboardData;
