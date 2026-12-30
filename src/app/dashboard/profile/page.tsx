import { redirect } from "next/navigation";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { Shell } from "@/components/dashboard/shell";
import { dashboardLinks } from "@/lib/dashboard-links";
import { requireUser } from "@/lib/session";

async function Profile() {
  const user = await requireUser();
  if (user.role !== "customer" && user.role !== "vendor") redirect("/dashboard/admin");
  return (
    <Shell links={dashboardLinks[user.role]}>
      <h1 className="mb-6 font-heading text-3xl font-bold">Profile Settings</h1>
      <ProfileForm vendor={user.role === "vendor"} />
    </Shell>
  );
}

export default function Page() {
  return <Suspense fallback={<Loading />}><Profile /></Suspense>;
}
