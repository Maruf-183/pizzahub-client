import { Suspense, type ReactNode } from "react";
import Loading from "@/app/loading";
import { requireUser, type Role } from "@/lib/session";

type Props = { role: Role; children: ReactNode };

async function Check({ role, children }: Props) {
  await requireUser(role);
  return <>{children}</>;
}

export function Guard(props: Props) {
  return <Suspense fallback={<Loading />}><Check {...props} /></Suspense>;
}