import { UserRole } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, parseAuthError } from "@/lib/session-user";

const createClassroomSchema = z.object({
  name: z.string().min(2).max(120),
  grade: z.number().int().min(1).max(12).optional(),
  description: z.string().max(300).optional(),
  inviteDurationDays: z.number().int().min(1).max(90).optional(),
});

function buildInviteCode() {
  return `CLS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

async function createUniqueInviteCode() {
  for (let i = 0; i < 10; i += 1) {
    const inviteCode = buildInviteCode();
    const existing = await prisma.classroom.findUnique({ where: { inviteCode } });
    if (!existing) {
      return inviteCode;
    }
  }

  throw new Error("INVITE_CODE_GENERATION_FAILED");
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req, [UserRole.TEACHER]);
    if (!user.teacherProfile) {
      return NextResponse.json({ error: "Ogretmen profili bulunamadi." }, { status: 400 });
    }

    const parsed = createClassroomSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Gecersiz sinif verisi.", issues: parsed.error.flatten() }, { status: 400 });
    }

    const inviteCode = await createUniqueInviteCode();
    const inviteDurationDays = parsed.data.inviteDurationDays ?? 30;
    const inviteExpiresAt = new Date(Date.now() + inviteDurationDays * 24 * 60 * 60 * 1000);

    const classroom = await prisma.classroom.create({
      data: {
        teacherId: user.teacherProfile.id,
        name: parsed.data.name,
        grade: parsed.data.grade,
        description: parsed.data.description,
        inviteCode,
        inviteEnabled: true,
        inviteExpiresAt,
      },
    });

    return NextResponse.json({
      message: "Sinif olusturuldu.",
      classroom: {
        id: classroom.id,
        name: classroom.name,
        grade: classroom.grade,
        inviteCode: classroom.inviteCode,
        inviteExpiresAt: classroom.inviteExpiresAt,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INVITE_CODE_GENERATION_FAILED") {
      return NextResponse.json({ error: "Davet kodu olusturulamadi, tekrar dene." }, { status: 500 });
    }

    const auth = parseAuthError(error);
    if (auth.status !== 500) {
      return NextResponse.json({ error: auth.message }, { status: auth.status });
    }

    console.error("Classroom create hatasi", error);
    return NextResponse.json({ error: "Sinif olusturulamadi." }, { status: 500 });
  }
}
