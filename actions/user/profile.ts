"use server";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { UserDTO } from "@/types/user";

const profileUpdate = async (id: string, data: Partial<UserDTO>) => {
  try {
    await dbConnect();
    const user = await User.findByIdAndUpdate(id, data);
    if (!user) {
      throw new Error("User not found!");
    }
    return true;
  } catch (e) {
    if (e instanceof Error) {
      throw new Error(e.message);
    } else {
      throw e;
    }
  }
};

export { profileUpdate };
