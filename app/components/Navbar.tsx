import { auth } from "@/auth";
import Link from "next/link";

const Navbar = async () => {
  const session = await auth();
  const isUser = session?.user ? true : false;
  return (
    <nav>
      <Link href="/">Waypoint</Link>
    </nav>
  );
};

export default Navbar;
