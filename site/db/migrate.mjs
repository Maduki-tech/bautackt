import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.log("[db:migrate] no DATABASE_URL set, skipping");
  process.exit(0);
}

const schemaPath = resolve(import.meta.dirname, "schema.sql");
const schema = readFileSync(schemaPath, "utf8");
const sql = neon(url);

await sql.query(schema);
console.log("[db:migrate] applied db/schema.sql");
