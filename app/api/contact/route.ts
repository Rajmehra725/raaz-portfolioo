// app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, service, message } = body;

    // Strict input validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: "Please provide a detailed project message (at least 10 characters)." },
        { status: 400 }
      );
    }

    // In production, you can forward this to Resend, SendGrid, or a webhook:
    console.log("[Portfolio Contact Inquiry Received]:", {
      timestamp: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      service: service || "General Inquiry",
      message: message.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been successfully received. Raaz Mehra will respond shortly.",
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("[Contact API Error]:", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while transmitting your message. Please reach out via WhatsApp or email directly.",
      },
      { status: 500 }
    );
  }
}
