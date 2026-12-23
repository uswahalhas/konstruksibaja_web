import nodemailer from "nodemailer";

export async function kirimEmail(to: string, subject: string, html: string, text: string) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error("SMTP_USER / SMTP_PASS belum diisi di .env");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"PT Agung Rahayu Indosteel" <${user}>`,
    to,
    subject,
    text,
    html,
  });
}