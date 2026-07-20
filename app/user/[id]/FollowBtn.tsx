"use client";
import { addFollower } from "@/actions/user/follow";
const FollowBtn = ({ id }: { id: string }) => {
  const handleFollow = () => {
    addFollower(id);
  };
  return <button onClick={handleFollow}>Follow</button>;
};

export default FollowBtn;
