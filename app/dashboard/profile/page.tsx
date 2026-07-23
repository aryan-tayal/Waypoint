"use client";
import { useEffect, useState } from "react";
import getUser from "@/actions/user/profile";
import { useForm } from "react-hook-form";
import ProfileForm from "./ProfileForm";

interface User {
  id: string;
  name: string;
  email: string;
  image: string;
  password: string | null;
  isPublic: boolean;
}

const page = () => {
  const [user, setUser] = useState<User>();
  useEffect(() => {
    const getData = async () => {
      const userData = await getUser();
      setUser(userData);
    };
    getData();
  }, []);

  return (
    <div>
      {user && (
        <>
          Profile <ProfileForm user={user} />
        </>
      )}
    </div>
  );
};

export default page;
