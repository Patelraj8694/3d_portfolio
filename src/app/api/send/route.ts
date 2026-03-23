import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";

const contactFormSchema = z.object({
  fullName: z.string().min(2, "Full name is invalid."),
  email: z.string().email({ message: "Email is invalid." }),
  message: z.string().min(10, "Message is too short."),
});

export async function POST(req: Request) {
  try {
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      return Response.json(
        { error: "Resend is not configured on the server." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const parsedBody = contactFormSchema.safeParse(body);

    if (!parsedBody.success) {
      return Response.json(
        { error: parsedBody.error.issues[0]?.message || "Invalid form input." },
        { status: 400 }
      );
    }

    const resend = new Resend(resendApiKey);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [config.email],
      subject: `Portfolio enquiry from ${parsedBody.data.fullName}`,
      react: EmailTemplate({
        fullName: parsedBody.data.fullName,
        email: parsedBody.data.email,
        message: parsedBody.data.message,
      }),
    });

    if (error) {
      return Response.json(
        { error: "Unable to send your message right now." },
        { status: 500 }
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: "Unexpected server error while sending the message." },
      { status: 500 }
    );
  }
}
