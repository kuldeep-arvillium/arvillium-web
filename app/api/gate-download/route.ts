import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email, resourceTitle, pdfUrl } = await req.json();

  if (!name || !email || !resourceTitle) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  const fromEmail = process.env.SENDGRID_FROM_EMAIL ?? "noreply@arvillium.com";

  if (apiKey) {
    try {
      await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: "sales@tendergyan.ai" }] }],
          from: { email: fromEmail },
          subject: `Resource Download: ${resourceTitle}`,
          content: [
            {
              type: "text/html",
              value: `
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Resource:</strong> ${resourceTitle}</p>
                <p><strong>PDF URL:</strong> ${pdfUrl ?? "N/A"}</p>
                <p><strong>Downloaded at:</strong> ${new Date().toUTCString()}</p>
              `,
            },
          ],
        }),
      });
    } catch (err) {
      // Log but don't block the download
      console.error("SendGrid error:", err);
    }
  }

  return NextResponse.json({ ok: true });
}
