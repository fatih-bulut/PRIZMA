import { UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { NextRequest } from "next/server";

const JWT_EXPIRATION_SECONDS = 60 * 60 * 24 * 7;

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET tanimlanmamis.");
  }

  return new TextEncoder().encode(secret);
}

export type AuthTokenPayload = {
  userId: string;
  email: string;
  role: UserRole;
};

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password: string, passwordHash: string): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}

export async function signAuthToken(payload: AuthTokenPayload): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${JWT_EXPIRATION_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifyAuthToken(token: string): Promise<AuthTokenPayload> {
  const { payload } = await jwtVerify(token, getJwtSecret());

  const userId = payload.userId;
  const email = payload.email;
  const role = payload.role;

  if (typeof userId !== "string" || typeof email !== "string" || typeof role !== "string") {
    throw new Error("Gecersiz token icerigi.");
  }

  if (![UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT, UserRole.PARENT].includes(role as UserRole)) {
    throw new Error("Gecersiz rol.");
  }

  return {
    userId,
    email,
    role: role as UserRole,
  };
}

export function getTokenFromRequest(req: NextRequest): string | null {
  const header = req.headers.get("authorization");
  if (header?.startsWith("Bearer ")) {
    return header.slice(7);
  }

  const cookieToken = req.cookies.get("auth_token")?.value;
  return cookieToken ?? null;
}

export const authCookie = {
  name: "auth_token",
  maxAge: JWT_EXPIRATION_SECONDS,
};
