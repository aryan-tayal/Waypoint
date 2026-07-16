"use client";

import { logout } from "@/lib/auth";
const LogoutBtn = () => {
  return (
    <div>
      <button onClick={logout}>Sign Out</button>
    </div>
  );
};

export default LogoutBtn;
