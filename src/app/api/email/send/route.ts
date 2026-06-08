import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authoption } from "@/app/api/auth/[...nextauth]/authOption";
import nodemailer from "nodemailer";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authoption);
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { to, subject, text, html, fromEmail } = await req.json();
    if (!to || !subject) {
      return NextResponse.json({ error: "Missing required fields: to, subject" }, { status: 400 });
    }

    // Default connection configuration
    let smtpConfig: any = null;

    // Try to fetch settings from Firestore
    try {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (apiKey && apiKey !== "your_firebase_api_key") {
        const configDocRef = doc(db, "users", session.user.email, "settings", "email_config");
        const docSnap = await getDoc(configDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          const accounts = data.accounts || [];
          
          // Find either the requested fromEmail, the designated default, or the first account
          let activeAccount = accounts.find((acc: any) => acc.username === fromEmail);
          if (!activeAccount) {
            activeAccount = accounts.find((acc: any) => acc.isDefault) || accounts[0];
          }

          if (activeAccount) {
            if (activeAccount.provider === "gmail") {
              smtpConfig = {
                service: "gmail",
                auth: {
                  user: activeAccount.username,
                  pass: activeAccount.password,
                },
              };
            } else if (activeAccount.provider === "outlook") {
              smtpConfig = {
                service: "outlook",
                auth: {
                  user: activeAccount.username,
                  pass: activeAccount.password,
                },
              };
            } else if (activeAccount.provider === "smtp") {
              smtpConfig = {
                host: activeAccount.smtpHost,
                port: parseInt(activeAccount.smtpPort, 10) || 587,
                secure: !!activeAccount.secure,
                auth: {
                  user: activeAccount.username,
                  pass: activeAccount.password,
                },
              };
            }
          }
        }
      }
    } catch (dbError) {
      console.warn("Could not fetch SMTP settings from Firestore, using environment variables or fallback:", dbError);
    }

    // Fallback: If no Firestore config found, use environment variable fallback
    if (!smtpConfig) {
      const fallbackHost = process.env.SMTP_HOST;
      const fallbackPort = parseInt(process.env.SMTP_PORT || "587", 10);
      const fallbackUser = process.env.SMTP_USER;
      const fallbackPass = process.env.SMTP_PASS;

      if (fallbackHost && fallbackUser && fallbackPass) {
        smtpConfig = {
          host: fallbackHost,
          port: fallbackPort,
          secure: fallbackPort === 465,
          auth: {
            user: fallbackUser,
            pass: fallbackPass,
          },
        };
      }
    }

    // If still no SMTP config, log the email and return a simulated success (development fallback mode)
    if (!smtpConfig) {
      console.log("=== EMAIL SENDING SIMULATION ===");
      console.log(`From: ${session.user.email}`);
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Content (text): ${text}`);
      console.log(`Content (html): ${html}`);
      console.log("================================");
      return NextResponse.json({
        success: true,
        message: "Email simulated successfully (SMTP settings not configured). Check server logs.",
        simulated: true,
      });
    }

    // Create transport and send email
    const transporter = nodemailer.createTransport(smtpConfig);

    const mailOptions = {
      from: smtpConfig.auth?.user || session.user.email,
      to,
      subject,
      text: text || "",
      html: html || "",
    };

    const info = await transporter.sendMail(mailOptions);
    return NextResponse.json({
      success: true,
      message: "Email sent successfully!",
      messageId: info.messageId,
    });
  } catch (error: any) {
    console.error("Failed to send email:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
