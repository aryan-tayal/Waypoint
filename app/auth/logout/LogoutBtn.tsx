"use client";

import { logout } from "@/actions/auth";
const LogoutBtn = () => {
  return (
    <div>
      <button onClick={logout}>Sign Out</button>
    </div>
  );
};

export default LogoutBtn;
