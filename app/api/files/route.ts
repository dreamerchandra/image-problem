import { NextResponse } from "next/server";
import { getAllFiles } from "@/lib/files";

export async function GET() {
  return NextResponse.json(getAllFiles());
}
