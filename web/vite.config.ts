import vinext from "vinext";
import { defineConfig } from "vite";

// Portable Node.js reader. No private Sites project or Cloudflare account is needed.
const dbUrl = process.env.NEXT_PUBLIC_ATLAS_DB_URL || "";
const dbKey = process.env.NEXT_PUBLIC_ATLAS_DB_KEY || "";
if ((dbUrl || dbKey) && (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(dbUrl) || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(dbKey))) {
  throw new Error("Reading sync needs a Supabase project URL and a publishable key (never a secret key).");
}
export default defineConfig({ plugins: [vinext()], define: {
  "process.env.NEXT_PUBLIC_ATLAS_DB_URL": JSON.stringify(dbUrl),
  "process.env.NEXT_PUBLIC_ATLAS_DB_KEY": JSON.stringify(dbKey),
} });
