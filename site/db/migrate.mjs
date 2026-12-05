import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import postgres from "postgres";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.log("[db:migrate] no DATABASE_URL set, skipping");
  process.exit(0);
}

const schemaPath = resolve(import.meta.dirname, "schema.sql");
const schema = readFileSync(schemaPath, "utf8");
const sql = postgres(url, { max: 1 });

try {
  await sql.unsafe(schema);
  console.log("[db:migrate] applied db/schema.sql");
} finally {
  await sql.end();
}
