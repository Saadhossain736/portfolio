
export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return Response.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();

    const { name, email, subject, message } = body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return Response.json(
        { success: false, message: "Invalid form data." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      cleanName.length < 2 ||
      cleanName.length > 100 ||
      !emailRegex.test(cleanEmail) ||
      cleanEmail.length > 254 ||
      cleanSubject.length < 3 ||
      cleanSubject.length > 150 ||
      cleanMessage.length < 10 ||
      cleanMessage.length > 5000
    ) {
      return Response.json(
        { success: false, message: "Please provide valid form information." },
        { status: 400 }
      );
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Saad Portfolio <onboarding@resend.dev>",
        to: ["saadhosssan@gmail.com"],
        reply_to: cleanEmail,
        subject: `Portfolio Contact: ${cleanSubject}`,
        text: `
Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
        `,
      }),
    });

    if (!response.ok) {
      console.error("Resend API error:", await response.text());

      return Response.json(
        { success: false, message: "Failed to send email. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return Response.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
