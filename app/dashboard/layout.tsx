import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  console.log("hhh");
  if (!session) {
    redirect("/login");
  }
  return (
    <div className="flex h-screen w-screen bg-slate-50 text-slate-900 antialiased overflow-hidden">
      {/* Sidebar will show up ONLY on dashboard routes */}

      <div className="flex flex-col flex-1 h-full overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
