"use client";
import { useState } from "react";
import { toggleFollow } from "@/actions/user/follow";
const FollowBtn = ({
  id,
  currentId,
  isFollowing,
}: {
  id: string;
  currentId: string;
  isFollowing: boolean;
}) => {
  const [following, setFollowing] = useState(isFollowing);
  const handleClick = async () => {
    if (currentId !== id) {
      setFollowing(await toggleFollow(id, currentId));
    }
  };
  return (
    <button onClick={handleClick}>{following ? "Unfollow" : "Follow"}</button>
  );
};

export default FollowBtn;
