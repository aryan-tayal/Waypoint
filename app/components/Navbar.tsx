import { auth } from "@/auth";
import Link from "next/link";
import LogoutBtn from "../auth/logout/LogoutBtn";

const Navbar = async () => {
  const session = await auth();
  const isUser = session?.user ? true : false;
  return (
    <nav>
      <Link href="/">Waypoint</Link>
      <Link href="/explore">Explore Trips</Link>
      {isUser && <Link href="/dashboard">Dashboard</Link>}
      {isUser && <LogoutBtn />}
    </nav>
  );
};

export default Navbar;
