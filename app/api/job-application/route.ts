import { NextRequest, NextResponse } from "next/server";

const ALLOWED_RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const name = formData.get("name")?.toString() ?? "";
  const email = formData.get("email")?.toString() ?? "";
  const phone = formData.get("phone")?.toString() ?? "";
  const message = formData.get("message")?.toString() ?? "";
  const jobTitle = formData.get("jobTitle")?.toString() ?? "";
  const slug = formData.get("slug")?.toString() ?? "";
  const resume = formData.get("resume");

  if (!name || !email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  if (!(resume instanceof File) || resume.size === 0) {
    return NextResponse.json({ error: "Resume is required" }, { status: 400 });
  }

  if (!ALLOWED_RESUME_TYPES.includes(resume.type)) {
    return NextResponse.json(
      { error: "Resume must be a PDF, DOC, or DOCX file" },
      { status: 400 }
    );
  }

  if (resume.size > MAX_RESUME_BYTES) {
    return NextResponse.json({ error: "Resume must be under 5MB" }, { status: 400 });
  }

  const apiKey = process.env.SENDGRID_API_KEY;
  const fromEmail = process.env.SENDGRID_FROM_EMAIL ?? "noreply@arvillium.ai";
  const base64Resume = Buffer.from(await resume.arrayBuffer()).toString("base64");

  try {
    const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: "sales@tendergyan.ai" }],
          },
        ],
        from: { email: fromEmail },
        subject: `New Job Application: ${jobTitle} — ${name}`,
        content: [
          {
            type: "text/html",
            value: `
              <p><strong>Job:</strong> ${jobTitle} (${slug})</p>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone || "N/A"}</p>
              <p><strong>Message:</strong></p>
              <p>${message || "N/A"}</p>
            `,
          },
        ],
        attachments: [
          {
            content: base64Resume,
            filename: resume.name || "resume.pdf",
            type: resume.type,
            disposition: "attachment",
          },
        ],
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error("SendGrid error:", errBody);
      return NextResponse.json({ error: "Failed to send application" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to send application" }, { status: 500 });
  }
}
