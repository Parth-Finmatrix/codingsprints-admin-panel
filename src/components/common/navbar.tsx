import UserNavbar from "@/features/navigation/UserNavbar";
import AdminNavbar from "@/features/navigation/AdminNavbar";
import { Role } from "@/utils/constant/common-constant";
import { auth } from "@/utils/auth/auth";

export async function NavbarPage() {
  const session = await auth();

  return (
    <header className="fixed top-0 h-18 z-50 w-full border-b-2 bg-background shadow-xl">
      {session?.user?.roles === Role.USER ? <UserNavbar /> : <AdminNavbar />}
    </header>
  );
}
