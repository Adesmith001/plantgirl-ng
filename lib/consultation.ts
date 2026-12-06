import { z } from "zod";
export const consultationSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.email().max(254),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9 ()-]{7,25}$/),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
    format: z.enum(["virtual", "in-person"]),
    privacy: z.literal(true),
  })
  .refine(
    (x) => {
      const d = new Date(x.date + "T" + x.time + ":00+01:00");
      return (
        Number.isFinite(d.getTime()) &&
        d.getTime() > Date.now() &&
        d.toISOString().slice(0, 10) === x.date
      );
    },
    {
      message: "Choose a future date and time in Africa/Lagos.",
      path: ["date"],
    }
  );

export function consultationEmailHref(input: unknown, recipient: string) {
  const data = consultationSchema.parse(input);
  const to = z.email().parse(recipient);
  const body = [
    "Hello, I would like to request a wellness consultation.",
    "",
    "Full name: " + data.name,
    "Email address: " + data.email,
    "Phone number: " + data.phone,
    "Preferred date: " + data.date,
    "Preferred time: " + data.time + " (Africa/Lagos)",
    "Consultation format: " +
      (data.format === "virtual" ? "Virtual" : "In person"),
    "Privacy acknowledgement: Yes",
    "",
    "Please contact me to confirm the appointment. Thank you.",
  ].join("\r\n");
  return (
    "mailto:" +
    to +
    "?subject=" +
    encodeURIComponent("Wellness consultation request") +
    "&body=" +
    encodeURIComponent(body)
  );
}
