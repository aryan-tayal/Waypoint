"use server";
import { signIn, signOut } from "@/auth";
import client from "@/lib/auth";
import bcrypt from "bcrypt";
export const loginGoogle = async () => {
  await signIn("google", { redirectTo: "/" });
};
export const loginCredentials = async (data: {
  email: string;
  password: string;
}) => {
  await signIn("credentials", { ...data, redirectTo: "/" });
};
export const logout = async () => {
  await signOut({ redirectTo: "/" });
};
export const register = async ({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) => {
  const db = (await client).db();
  const existing = await db.collection("users").findOne({ email });
  if (existing) {
    throw new Error("Email already registered");
  }
  const hash = await bcrypt.hash(password, 12);
  await db.collection("users").insertOne({
    name,
    email,
    password: hash,
    image: null,
    emailVerified: null,
    isPublic: true,
    followers: [],
    following: [],
    isActive: true,
    lastActive: new Date(),
    createdAt: new Date(),
  });
  await signIn("credentials", {
    email,
    password,
    redirectTo: "/",
  });
};
