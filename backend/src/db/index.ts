import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { env } from "../config/env";

const pool = new Pool({
  connectionString: env.databaseUrl,
});

export const db = drizzle(pool, {
  schema,
  logger: true,
});

export async function checkDbConnection() {
  try {
    const client = await pool.connect();
    await client.query("SELECT 1");
    client.release();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed", error);
  }
}
