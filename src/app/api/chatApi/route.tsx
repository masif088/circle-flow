import { ChatApiData } from "@/app/apiData/chatApiData";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(ChatApiData);
}
