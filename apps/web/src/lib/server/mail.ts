import "server-only";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { mailConfig, mailRecipients, mailTransport } from "./env";
import { sendViaGraph } from "./graphMail";

export type Attachment = {
  filename: string;
  content: Buffer;
  contentType: string;
};

/** Where the `console` transport drops rendered mails, relative to the repo root. */
const PREVIEW_DIR = ".mail-preview";

/**
 * One transport per process. Nodemailer pools connections, and building a fresh
 * transport per submission would open a new SMTP session every time. Ethereal
 * additionally needs an account created before the first send, so this is a
 * promise rather than a plain value.
 */
let cached: Promise<nodemailer.Transporter> | null = null;

async function build(): Promise<nodemailer.Transporter> {
  const mode = mailTransport();

  if (mode === "console") {
    // `jsonTransport` renders the message fully (headers, encoded attachments)
    // without connecting anywhere, so what gets logged is the real thing.
    return nodemailer.createTransport({ jsonTransport: true });
  }

  if (mode === "ethereal") {
    const account = await nodemailer.createTestAccount();
    console.info(
      `\n[mail] Ethereal test inbox: https://ethereal.email/login` +
        `\n[mail]   user: ${account.user}\n[mail]   pass: ${account.pass}\n`,
    );
    return nodemailer.createTransport({
      host: account.smtp.host,
      port: account.smtp.port,
      secure: account.smtp.secure,
      auth: { user: account.user, pass: account.pass },
    });
  }

  const config = mailConfig();
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.password },
    pool: true,
  });
}

function transport(): Promise<nodemailer.Transporter> {
  cached ??= build();
  return cached;
}

/**
 * Renders `fields` as a plain-text mail. Deliberately not HTML: these go to a
 * shared inbox and get read, quoted and forwarded, and plain text survives all
 * three. Empty values are dropped rather than shown as blank rows.
 */
export function formatFields(fields: Record<string, string | null | undefined>): string {
  const width = Math.max(...Object.keys(fields).map((k) => k.length));
  return Object.entries(fields)
    .filter(([, value]) => value != null && value !== "")
    .map(([label, value]) => `${label.padEnd(width)} : ${value}`)
    .join("\n");
}

export async function sendMail(options: {
  to: string;
  subject: string;
  text: string;
  /** The visitor's address, so hitting reply in the inbox answers them. */
  replyTo?: string;
  attachments?: Attachment[];
}): Promise<void> {
  const mode = mailTransport();

  // Graph is not an SMTP transport, so it bypasses nodemailer entirely.
  if (mode === "graph") {
    await sendViaGraph(options);
    return;
  }

  const from = mode === "smtp" ? mailConfig().from : mailRecipients().from;

  // Snapshot the attachment bytes before sending: nodemailer's jsonTransport
  // rewrites `content` in place to a base64 string, so reading it afterwards
  // would write an unopenable "PDF" full of base64 text into the preview dir.
  const originals = (options.attachments ?? []).map((a) => ({
    filename: a.filename,
    contentType: a.contentType,
    bytes: Buffer.from(a.content),
  }));

  const info = await (await transport()).sendMail({
    from,
    to: options.to,
    subject: options.subject,
    text: options.text,
    replyTo: options.replyTo,
    attachments: options.attachments,
  });

  if (mode === "console") {
    const attachments = originals.length
      ? originals
          .map((a) => `${a.filename} (${a.contentType}, ${a.bytes.byteLength} bytes)`)
          .join(", ")
      : "none";

    console.info(
      [
        "",
        "=".repeat(72),
        `MAIL (not sent — MAIL_TRANSPORT=console)`,
        `To          : ${options.to}`,
        `From        : ${from}`,
        `Reply-To    : ${options.replyTo ?? "(none)"}`,
        `Subject     : ${options.subject}`,
        `Attachments : ${attachments}`,
        "-".repeat(72),
        options.text,
        "=".repeat(72),
        "",
      ].join("\n"),
    );

    // Also written to disk so a long mail can be read properly and an
    // attachment can be opened, which a terminal cannot do.
    try {
      const dir = path.join(process.cwd(), "..", "..", PREVIEW_DIR);
      await mkdir(dir, { recursive: true });
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      const slug = options.subject.replace(/[^\w.-]+/g, "-").slice(0, 60);
      await writeFile(
        path.join(dir, `${stamp}-${slug}.json`),
        typeof info.message === "string" ? info.message : JSON.stringify(info, null, 2),
        "utf8",
      );
      for (const attachment of originals) {
        await writeFile(path.join(dir, `${stamp}-${attachment.filename}`), attachment.bytes);
      }
    } catch (error) {
      // A preview that cannot be written must not fail the submission.
      console.warn("[mail] could not write preview file", error);
    }
    return;
  }

  if (mode === "ethereal") {
    console.info(`[mail] preview: ${nodemailer.getTestMessageUrl(info)}`);
  }
}
