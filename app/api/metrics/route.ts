import { NextResponse } from "next/server";
import { metrics } from "@/db/data";

export async function GET() {
  return NextResponse.json(metrics);
}
