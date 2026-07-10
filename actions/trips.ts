"use server";
import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";

interface TripFormData {
  title: string;
  startDate: string;
  endDate?: string;
  isPublic: boolean;
}
function isValidDate(dateString: string) {
  const date = new Date(dateString);
  return (
    Object.prototype.toString.call(date) === "[object Date]" &&
    !isNaN(date.getTime())
  );
}
export async function createTrip(data: TripFormData) {
  try {
    await dbConnect();
    if (
      !data.title ||
      !data.startDate ||
      !isValidDate(data.startDate) ||
      (data.endDate && !isValidDate(data.endDate))
    ) {
      throw new Error("Invalid or empty data provided.");
    }
    const trip = await Trip.create(data);
    if (!trip) {
      throw new Error("Error in creating new trip.");
    }
    return { id: trip._id.toString() };
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
    }
  }
}
