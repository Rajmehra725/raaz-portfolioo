// app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, service, message, _hp } = body;

    // 1. Anti-spam honeypot detection
    if (_hp && typeof _hp === "string" && _hp.trim().length > 0) {
      console.warn("[Spam Bot Detected]: Honeypot triggered", { ip: request.headers.get("x-forwarded-for") });
      // Return 400 to block bot submissions
      return NextResponse.json(
        { success: false, error: "Spam submission rejected." },
        { status: 400 }
      );
    }

    // 2. Client & Server input validation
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

    const effectiveSubject = subject || service || "General Project Inquiry";
    if (!effectiveSubject || typeof effectiveSubject !== "string" || effectiveSubject.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide a project subject or service category." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { success: false, error: "Please provide detailed project requirements (at least 10 characters)." },
        { status: 400 }
      );
    }

    // 3. Process inquiry & check for optional email service integration
    const sanitizedData = {
      timestamp: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      subject: effectiveSubject.trim(),
      message: message.trim(),
    };

    console.log("[Portfolio Inquiry Logged Successfully]:", sanitizedData);

    // Optional environment variable mail integration (e.g., RESEND_API_KEY)
    if (process.env.RESEND_API_KEY) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: ["nagiyaraj.725@gmail.com"],
            subject: `New Inquiry from ${sanitizedData.name}: ${sanitizedData.subject}`,
            text: `Name: ${sanitizedData.name}\nEmail: ${sanitizedData.email}\nSubject/Service: ${sanitizedData.subject}\n\nMessage:\n${sanitizedData.message}\n\nSent at: ${sanitizedData.timestamp}`,
          }),
        });

        if (!resendRes.ok) {
          console.warn("[Resend Transmit Notice]: External mail API returned", resendRes.status);
        }
      } catch (mailErr) {
        console.error("[Email Dispatch Exception]:", mailErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been successfully transmitted. Raj Mehra will review and respond shortly.",
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("[Contact Route Error]:", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected transmission error occurred. Please contact Raj Mehra directly via WhatsApp (+91 7509291446) or email (nagiyaraj.725@gmail.com).",
      },
      { status: 500 }
    );
  }
}
