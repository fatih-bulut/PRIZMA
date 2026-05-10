import { UserRole } from "@prisma/client";
import { NextRequest } from "next/server";

import { getTokenFromRequest, verifyAuthToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function getAuthenticatedUser(req: NextRequest, allowedRoles?: UserRole[]) {
  const token = getTokenFromRequest(req);
  if (!token) {
    throw new Error("UNAUTHORIZED");
  }

  const payload = await verifyAuthToken(token);

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    include: {
      studentProfile: true,
      teacherProfile: true,
      parentProfile: true,
    },
  });

  if (!user || !user.isActive) {
    throw new Error("UNAUTHORIZED");
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    throw new Error("FORBIDDEN");
  }

  return user;
}

export function parseAuthError(error: unknown) {
  if (error instanceof Error && error.message === "UNAUTHORIZED") {
    return { status: 401, message: "Oturum gerekli." };
  }

  if (error instanceof Error && error.message === "FORBIDDEN") {
    return { status: 403, message: "Bu islem icin yetkin yok." };
  }

  return { status: 500, message: "Beklenmeyen bir hata olustu." };
}
