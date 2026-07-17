import { auth } from "@/auth";
import LogoutBtn from "./auth/logout/LogoutBtn";
import Link from "next/link";

const Home = async () => {
  const session = await auth();
  if (session) {
    return (
      <main>
        Hello {session.user.name}
        <LogoutBtn />
      </main>
    );
  }
  return <Link href="/auth/login">Login</Link>;
};
export default Home;
