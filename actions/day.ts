"use server";
import dbConnect from "@/lib/mongodb";
import Day from "@/models/Day";
import { DayDTO } from "@/types/Day";

export const createDays = async (data: DayDTO[]) => {
  try {
    await dbConnect();
    console.log(data);
    if (!data.filter((d) => d.date) || !data.filter((d) => d.trip)) {
      throw new Error("Incomplete or invalid day data.");
    }
    const days = await Day.insertMany(data);
    if (!days.length) {
      throw new Error("Error in adding new day.");
    }
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      console.log(e);
      throw e;
    }
  }
};
