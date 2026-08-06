"use server";
import dbConnect from "@/lib/mongodb";
import Trip from "@/models/Trip";
import Day from "@/models/Day";
import { auth } from "@/auth";
import User from "@/models/User";
import { TripData } from "@/types/trip";
import { deleteImage, deleteImagesFolder, uploadImage } from "./cloudinary";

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
    if (
      !data.title ||
      !data.startDate ||
      !data.coverImg ||
      !isValidDate(data.startDate) ||
      (data.endDate && !isValidDate(data.endDate))
    ) {
      throw new Error("Invalid or empty data provided.");
    }
    const trip = new Trip(data);
    const imgResult = await uploadImage(
      data.coverImg,
      `/${trip._id.toString()}/cover`,
    );
    if (!imgResult) {
      throw new Error("Error in uploading cover image");
    }
    trip.coverImg = imgResult;
    trip.owner = user._id;
    await trip.save();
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
export const editTripCover = async (id: string, file: File) => {
  const trip = await Trip.findById(id);
  if (!trip) {
    throw new Error("Trip not found!");
  }
  await deleteImage(trip.coverImg);
  trip.coverImg = await uploadImage(file, `/${id}/cover`);
  await trip.save();
};
export const deleteTrip = async (id: string) => {
  try {
    await dbConnect();
    await Trip.findByIdAndDelete(id);
    await Day.deleteMany({ trip: id });
    await deleteImagesFolder(id);
    return true;
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
    }
  }
};
