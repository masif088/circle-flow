import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebaseAdmin";
import { getServerSession } from "next-auth";
import { authoption } from "@/app/api/auth/[...nextauth]/authOption";

export async function POST(request: Request) {
  try {
    // Opsional: Validasi session admin jika diperlukan
    const session = await getServerSession(authoption);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { email, password, displayName } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and Password are required" }, { status: 400 });
    }

    // Buat user di Firebase Authentication
    const userRecord = await adminAuth.createUser({
      email,
      password,
      displayName: displayName || email.split("@")[0],
    });

    return NextResponse.json({ uid: userRecord.uid });
  } catch (error: any) {
    console.error("Error creating user in Firebase Auth:", error);
    return NextResponse.json({ error: error.message || "Failed to create user" }, { status: 500 });
  }
}
