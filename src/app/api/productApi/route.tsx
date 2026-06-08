import { ProductApiData } from "@/app/apiData/productApiData";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(ProductApiData);
}
