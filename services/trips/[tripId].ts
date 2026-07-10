import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";

export const getTrip = async (id: string) => {
  try {
    await dbConnect();
    const trip = await Trip.findById(id);
    if (!trip) {
      throw new Error("Could not find trip");
    }
    return trip;
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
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
