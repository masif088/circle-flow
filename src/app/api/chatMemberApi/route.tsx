import { ChatMemberApiData } from "@/app/apiData/chatMemberApiData";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(ChatMemberApiData);
}
