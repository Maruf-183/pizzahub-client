import { attachDatabasePool } from "@vercel/functions";
import { MongoClient } from "mongodb";

export const client = new MongoClient(process.env.MONGODB_URI!, { maxIdleTimeMS: 5000 });

client.on("topologyClosed", () => {
  const holder = client as unknown as { topology?: unknown };
  holder.topology = undefined;
});

attachDatabasePool(client);

export const db = client.db("pizzahub");
