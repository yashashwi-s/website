import { makeMigrationHandler } from "@/lib/arras-migration-handler.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 10;

// Read the kill switch at request time, including warm serverless invocations.
export async function POST(request) { return makeMigrationHandler()(request); }
