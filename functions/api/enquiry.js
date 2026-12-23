export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();

    if (body.website) {
      return Response.json({ ok: true });
    }

    const name = String(body.name || "").trim().slice(0, 100);
    const email = String(body.email || "").trim().slice(0, 160);
    const company = String(body.company || "").trim().slice(0, 120);
    const interest = String(body.interest || "").trim().slice(0, 120);
    const message = String(body.message || "").trim().slice(0, 3000);

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !interest || !message) {
      return Response.json({ error: "Please complete all required fields." }, { status: 400 });
    }

    if (!env.RESEND_API_KEY) {
      return Response.json({ error: "Email service is not configured." }, { status: 503 });
    }

    const content = [
      "New website enquiry — NetSecWorks Solutions",
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      `Interest: ${interest}`,
      "",
      "Message:",
      message
    ].join("\n");

    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: env.MAIL_FROM || "NetSecWorks Website <onboarding@resend.dev>",
        to: ["contact@netsecworks.com"],
        reply_to: email,
        subject: `Website enquiry: ${interest}`,
        text: content
      })
    });

    if (!sent.ok) {
      return Response.json({ error: "Unable to send enquiry." }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}
