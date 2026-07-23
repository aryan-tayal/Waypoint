"use server";

import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcrypt";

const changePassword = async (data: { prevPwd?: string; newPwd: string }) => {
  const session = await auth();
  if (!session || !session.user) {
    throw new Error("User not found!");
  }
  await dbConnect();
  const user = await User.findById(session.user.id);
  if (!user) {
    throw new Error("User not found!");
  }
  if (user.password) {
    if (!data.prevPwd) {
      throw new Error("Previous password is required");
    }
    const valid = await bcrypt.compare(data.prevPwd, user.password);
    if (!valid) {
      throw new Error("Previous password is incorrect.");
    }
  }
  user.password = await bcrypt.hash(data.newPwd, 12);
  await user.save();
};

export default changePassword;
