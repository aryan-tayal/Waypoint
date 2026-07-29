"use server";
import dbConnect from "@/lib/mongodb";
import Day from "@/models/Day";
import { DayDTO } from "@/types/day";

export const changeDays = async (data: DayDTO[]) => {
  console.log("hi");
  try {
    await dbConnect();
    if (
      !data.filter((d) => d.date).length ||
      new Set(data.map((d) => d.trip)).size !== 1
    ) {
      throw new Error("Incomplete or invalid day data.");
    }
    const existingDays = await Day.find({ trip: data[0].trip });
    const dataIds = new Set(data.map((d) => d.id));
    const existingIds = new Set(existingDays.map((d) => d.id));
    const toDelete = existingDays.filter((day) => !dataIds.has(day.id));
    const toAdd = data.filter((day) => !existingIds.has(day.id));
    const toEdit = data.filter((day) => existingIds.has(day.id));
    await Day.insertMany(toAdd.map(({ id, ...day }) => day));
    await Day.deleteMany({
      _id: { $in: toDelete.map((d) => d.id) },
    });
    for (const editDay of toEdit) {
      await Day.findByIdAndUpdate(editDay.id, editDay);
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
