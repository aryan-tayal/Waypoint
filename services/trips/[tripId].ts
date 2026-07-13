import dbConnect from "@/lib/mongodb";
import "@/models/index";
import Trip from "@/models/Trip";
import Day from "@/models/Day";
export const getTrip = async (id: string) => {
  try {
    await dbConnect();
    const trip = await Trip.findById(id).lean();

    if (!trip) {
      throw new Error("Could not find trip");
    }
    const days = await Day.find({ trip: trip._id }).sort({ date: 1 }).lean();
    return {
      trip: {
        id: trip._id.toString(),
        title: trip.title,
        isPublic: trip.isPublic,
        startDate: trip.startDate.toDateString(),
        endDate: trip.endDate?.toDateString() ?? null,
      },
      days: days.map((day) => ({
        id: day._id.toString(),
        date: day.date.toISOString(),
        trip: day.trip.toString(),
        blocks: day.blocks,
      })),
    };
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
      throw e;
    }
  }
};
export const deleteTrip = async (id: string) => {
  try {
    await dbConnect();
    await Trip.findByIdAndDelete(id);
    return true;
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
    }
  }
};
