import nodemailer from 'nodemailer';
import { PrismaClient } from '@prisma/client';
import { env } from '../config/env.js';
import type { ContactInput } from '../validators/contact.js';

let prisma: PrismaClient | undefined;

function getPrisma() {
  if (!env.databaseUrl) return undefined;
  prisma ??= new PrismaClient();
  return prisma;
}

function smtpConfigured() {
  return Boolean(env.smtp.host && env.smtp.user && env.smtp.pass && env.contactFrom && env.contactTo);
}

export async function saveContactSubmission(input: ContactInput) {
  const client = getPrisma();
  if (client) {
    await client.contactSubmission.create({ data: input });
  }

  if (!smtpConfigured()) {
    return {
      delivered: false,
      message: 'Submission received in development mode. Email delivery is not configured.',
    };
  }

  const transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: { user: env.smtp.user, pass: env.smtp.pass },
  });

  await transporter.sendMail({
    from: env.contactFrom,
    to: env.contactTo,
    replyTo: input.email,
    subject: `[Portfolio] ${input.subject}`,
    text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
  });

  return {
    delivered: true,
    message: 'Thank you. Your message has been sent.',
  };
}
