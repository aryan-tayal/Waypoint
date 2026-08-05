"use server";
import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";
import { auth } from "@/auth";
import User from "@/models/User";
import { TripData } from "@/types/trip";
import { uploadImage } from "./cloudinary";

interface TripFormData {
  title: string;
  startDate: string;
  endDate?: string;
  isPublic: boolean;
  coverImg: File;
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
    const session = await auth();
    if (!session || !session.user.email) {
      throw new Error("User not found.");
    }
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      throw new Error("User not found.");
    }
    const imgResult = await uploadImage(data.coverImg, "/covers");
    if (
      !data.title ||
      !data.startDate ||
      !data.coverImg ||
      !imgResult ||
      !isValidDate(data.startDate) ||
      (data.endDate && !isValidDate(data.endDate))
    ) {
      throw new Error("Invalid or empty data provided.");
    }
    const trip = await Trip.create({
      ...data,
      owner: user._id,
      coverImg: imgResult,
    });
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
export const editTrip = async (id: string, data: Partial<TripData>) => {
  const trip = await Trip.findByIdAndUpdate(id, data);
  if (!trip) {
    throw new Error("Trip not found!");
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
