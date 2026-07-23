"use server";

import User from "@/models/User";
import { UserDTO } from "@/types/user";

const profileUpdate = async (id: string, data: Partial<UserDTO>) => {
  try {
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
