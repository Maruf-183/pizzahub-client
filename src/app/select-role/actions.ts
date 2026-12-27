"use server";

import { ObjectId } from "mongodb";
import { db } from "@/lib/auth";
import { getSession } from "@/lib/session";

export async function saveRole(role: string, businessName: string) {
  const session = await getSession();
  const name = businessName.trim();
  const valid = role === "customer" || (role === "vendor" && name);
  if (!session || session.user.role || !valid) return false;
  await db.collection("users").updateOne(
    { _id: new ObjectId(session.user.id) },
    { $set: role === "vendor" ? { role, businessName: name } : { role } },
  );
  return true;
}