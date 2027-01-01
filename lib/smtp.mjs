import tls from "node:tls";
import crypto from "node:crypto";

const SMTP_HOST = "smtp.gmail.com";
const SMTP_PORT = 465;

class SmtpReader {
  constructor(socket) {
    this.socket = socket;
    this.buffer = "";
    this.currentCode = null;
    this.currentLines = [];
    this.responses = [];
    this.waiters = [];
    this.error = null;
    socket.setEncoding("utf8");
    socket.on("data", (chunk) => this.onData(chunk));
    socket.on("error", (err) => this.fail(err));
    socket.on("close", () => this.fail(new Error("SMTP connection closed")));
  }

  onData(chunk) {
    this.buffer += chunk;
    let index;
    while ((index = this.buffer.indexOf("\n")) >= 0) {
      const line = this.buffer.slice(0, index).replace(/\r$/, "");
      this.buffer = this.buffer.slice(index + 1);
      const match = /^(\d{3})([ -])(.*)$/.exec(line);
      if (!match) continue;
      this.currentCode = Number(match[1]);
      this.currentLines.push(line);
      if (match[2] === " ") {
        const response = { code: this.currentCode, text: this.currentLines.join("\n") };
        this.currentCode = null;
        this.currentLines = [];
        const waiter = this.waiters.shift();
        if (waiter) waiter.resolve(response);
        else this.responses.push(response);
      }
    }
  }

  fail(err) {
    if (this.error) return;
    this.error = err;
    for (const waiter of this.waiters.splice(0)) waiter.reject(err);
  }

  handle(response) {
    if (response.code >= 400) {
      const lastLine = response.text.split("\n").pop();
      throw new Error(`SMTP error ${response.code}: ${lastLine}`);
    }
    return response;
  }

  read() {
    if (this.responses.length) {
      try { return Promise.resolve(this.handle(this.responses.shift())); }
      catch (err) { return Promise.reject(err); }
    }
    if (this.error) return Promise.reject(this.error);
    return new Promise((resolve, reject) => {
      this.waiters.push({ resolve, reject });
    }).then((response) => this.handle(response));
  }
}

function connect() {
  return new Promise((resolve, reject) => {
    const socket = tls.connect({
      host: SMTP_HOST,
      port: SMTP_PORT,
      servername: SMTP_HOST
    });
    const timer = setTimeout(() => {
      socket.destroy(new Error("SMTP connection timed out"));
    }, 30000);
    socket.once("secureConnect", () => {
      clearTimeout(timer);
      socket.setTimeout(45000, () => socket.destroy(new Error("SMTP session timed out")));
      resolve(socket);
    });
    socket.once("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

async function openSession() {
  const socket = await connect();
  const reader = new SmtpReader(socket);
  const send = async (line) => {
    if (line !== undefined && line !== null) socket.write(line + "\r\n");
    return reader.read();
  };
  const greeting = await reader.read();
  const ehlo = await send("EHLO morning-watch.local");
  return { socket, reader, send, greeting, ehlo };
}

export async function smtpCheck() {
  const session = await openSession();
  try {
    await session.send("QUIT");
  } catch {
    // Some servers close immediately after QUIT; the connection already worked.
  }
  session.socket.end();
  return {
    greeting: session.greeting.text,
    ehlo: session.ehlo.text
  };
}

function wrap76(base64) {
  return base64.replace(/.{1,76}/g, "$&\r\n").replace(/\r\n$/, "");
}

function encodeSubject(subject) {
  const clean = String(subject).replace(/[\r\n]+/g, " ").trim();
  if (/^[\x20-\x7E]*$/.test(clean)) return clean;
  return `=?UTF-8?B?${Buffer.from(clean, "utf8").toString("base64")}?=`;
}

function buildMessage({ from, to, fromName, subject, text, html }) {
  const boundary = `morning-watch-${crypto.randomBytes(12).toString("hex")}`;
  const domain = from.split("@")[1] || "localhost";
  const headers = [
    `From: "${String(fromName).replace(/["\r\n]/g, "")}" <${from}>`,
    `To: <${to}>`,
    `Subject: ${encodeSubject(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${domain}>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`
  ].join("\r\n");

  const textPart = [
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap76(Buffer.from(text, "utf8").toString("base64"))
  ].join("\r\n");

  const htmlPart = [
    `--${boundary}`,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap76(Buffer.from(html, "utf8").toString("base64"))
  ].join("\r\n");

  return `${headers}\r\n\r\n${textPart}\r\n${htmlPart}\r\n--${boundary}--\r\n`;
}

export async function sendMail({ from, to, fromName = "The Kingdom Watch", subject, text, html, user, pass }) {
  const cleanFrom = String(from).replace(/[\r\n<>]/g, "").trim();
  const cleanTo = String(to).replace(/[\r\n<>]/g, "").trim();
  const cleanUser = String(user || cleanFrom).replace(/[\r\n]/g, "").trim();
  const cleanPass = String(pass || "").replace(/\s+/g, "");
  if (!cleanFrom.includes("@") || !cleanTo.includes("@")) throw new Error("Invalid sender or recipient email address.");
  if (!cleanPass) throw new Error("Gmail app password is missing.");

  const session = await openSession();
  const { socket, send } = session;
  try {
    await send("AUTH LOGIN");
    await send(Buffer.from(cleanUser, "utf8").toString("base64"));
    await send(Buffer.from(cleanPass, "utf8").toString("base64"));
    await send(`MAIL FROM:<${cleanFrom}>`);
    await send(`RCPT TO:<${cleanTo}>`);
    await send("DATA");
    const message = buildMessage({ from: cleanFrom, to: cleanTo, fromName, subject, text, html });
    const stuffed = message
      .split("\r\n")
      .map((line) => (line.startsWith(".") ? "." + line : line))
      .join("\r\n");
    socket.write(stuffed + "\r\n.\r\n");
    const accepted = await session.reader.read();
    try {
      await send("QUIT");
    } catch {
      // Ignore a close after the message was accepted.
    }
    socket.end();
    return accepted;
  } catch (err) {
    socket.destroy();
    throw err;
  }
}
