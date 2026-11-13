import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, interest, message } = body;

    // Basic Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Gmail SMTP credentials from environment
    const gmailUser =
      process.env.GMAIL_USER ||
      process.env.SMTP_USER ||
      "sivaarun10@gmail.com";
    const gmailPass =
      process.env.GMAIL_APP_PASSWORD ||
      process.env.SMTP_PASS ||
      process.env.GMAIL_PASS;

    // If Gmail credentials exist, dispatch via nodemailer
    if (gmailPass) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      // 1. Email to Arun
      await transporter.sendMail({
        from: `"${name} (Portfolio)" <${gmailUser}>`,
        to: gmailUser,
        replyTo: email,
        subject: `New Inquiry from ${name} — ${interest || "Portfolio Contact"}`,
        text: `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
            <div style="border-bottom: 2px solid #2563eb; padding-bottom: 16px; margin-bottom: 20px;">
              <h2 style="color: #0f172a; margin: 0; font-size: 20px;">New Portfolio Inquiry</h2>
              <p style="color: #64748b; margin: 4px 0 0; font-size: 13px;">Received from portfolio website</p>
            </div>
            
            <div style="margin-bottom: 20px;">
              <p style="margin: 0 0 8px; font-size: 14px;"><strong style="color: #334155;">Sender Name:</strong> ${name}</p>
              <p style="margin: 0 0 8px; font-size: 14px;"><strong style="color: #334155;">Sender Email:</strong> <a href="mailto:${email}" style="color: #2563eb;">${email}</a></p>
              <p style="margin: 0 0 8px; font-size: 14px;"><strong style="color: #334155;">Project / Interest:</strong> <span style="background: #eff6ff; color: #1d4ed8; padding: 2px 8px; border-radius: 6px; font-size: 12px; font-weight: 600;">${interest || "General Inquiry"}</span></p>
            </div>

            <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
              <p style="color: #475569; margin: 0 0 6px; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em;">Message Payload</p>
              <p style="color: #0f172a; margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>

            <div style="font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; padding-top: 12px;">
              Sent via Arunkumar Sivakumar Portfolio Contact System
            </div>
          </div>
        `,
      });

      // 2. Automated Confirmation Email to the sender
      try {
        await transporter.sendMail({
          from: `"Arunkumar Sivakumar" <${gmailUser}>`,
          to: email,
          subject: `Thanks for reaching out, ${name}!`,
          text: `Hi ${name},\n\nThank you for reaching out through my portfolio. I've received your note regarding "${interest || "your project"}" and will review it and get back to you within 24 hours.\n\nBest regards,\nArunkumar Sivakumar\nAI & Backend Systems Engineer\nsivaarun10@gmail.com`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
              <h3 style="color: #0f172a; margin: 0 0 12px; font-size: 18px;">Thank you for getting in touch!</h3>
              <p style="color: #475569; font-size: 14px; line-height: 1.6; margin: 0 0 16px;">
                Hi <strong>${name}</strong>,<br/><br/>
                I've received your message regarding <strong>${interest || "your project"}</strong>. I take every collaboration and engineering inquiry seriously and will get back to you shortly (typically within 24 hours).
              </p>
              <div style="border-top: 1px solid #f1f5f9; padding-top: 16px; margin-top: 20px;">
                <p style="color: #0f172a; font-weight: bold; margin: 0; font-size: 14px;">Arunkumar Sivakumar</p>
                <p style="color: #64748b; margin: 2px 0 0; font-size: 12px;">AI & Backend Systems Engineer</p>
                <p style="color: #2563eb; margin: 4px 0 0; font-size: 12px;"><a href="mailto:sivaarun10@gmail.com" style="color: #2563eb; text-decoration: none;">sivaarun10@gmail.com</a> • <a href="https://akzworld.vercel.app" style="color: #2563eb; text-decoration: none;">akzworld.vercel.app</a></p>
              </div>
            </div>
          `,
        });
      } catch (autoAckError) {
        console.warn("Auto-reply skipped or failed:", autoAckError);
      }

      return NextResponse.json({
        success: true,
        message: "Your message has been sent successfully via Gmail SMTP!",
      });
    } else {
      // Fallback mode if GMAIL_APP_PASSWORD is not set yet in environment
      console.log(
        `[Contact API - Local Log] Message from ${name} <${email}> regarding "${interest}": "${message}".`
      );
      console.log(
        `[Notice] Configure GMAIL_APP_PASSWORD in .env.local to deliver via Gmail SMTP.`
      );

      return NextResponse.json({
        success: true,
        message:
          "Your message has been received! (SMTP simulated until GMAIL_APP_PASSWORD is configured).",
      });
    }
  } catch (error: any) {
    console.error("Error sending contact email:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or email sivaarun10@gmail.com directly." },
      { status: 500 }
    );
  }
}
