import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import type { Role } from "@prisma/client";

const SESSION_COOKIE = "suuqexchange_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days
const SESSION_VERSION = "1";

export type SessionUser = {
  id: string;
  email: string;
  role: Role;
  name: string | null;
};

function getSecret(): string {
  const secret = process.env.NEXTAUTH_SECRET;
  if (secret && secret !== "your-secret-here") return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("NEXTAUTH_SECRET must be set in production.");
  }
  return "dev-fallback-secret-change-in-production";
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

function encodeSession(payload: SessionUser): string {
  const data = JSON.stringify({ ...payload, v: SESSION_VERSION });
  const encoded = Buffer.from(data).toString("base64url");
  const signature = sign(encoded);
  return `${encoded}.${signature}`;
}

function decodeSession(token: string): SessionUser | null {
  try {
    const [encoded, sig] = token.split(".");
    if (!encoded || !sig) return null;
    if (sign(encoded) !== sig) return null;
    const json = Buffer.from(encoded, "base64url").toString("utf-8");
    const data = JSON.parse(json) as SessionUser & { v?: string };
    if (data.id && data.email && data.role) return data;
  } catch {
    // ignore
  }
  return null;
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (password.length > 128) return "Password must be less than 128 characters.";
  if (!/[a-zA-Z]/.test(password)) return "Password must contain at least one letter.";
  if (!/[0-9]/.test(password)) return "Password must contain at least one number.";
  return null;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSession(user: SessionUser): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, encodeSession(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return decodeSession(token);
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function requireAuth(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

export async function requireRole(allowed: Role[]): Promise<SessionUser> {
  const session = await requireAuth();
  if (!allowed.includes(session.role)) redirect("/dashboard");
  return session;
}
