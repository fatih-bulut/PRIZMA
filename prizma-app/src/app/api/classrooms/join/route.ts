import { UserRole } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, parseAuthError } from "@/lib/session-user";

const joinClassroomSchema = z.object({
  inviteCode: z.string().min(4).max(30),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req, [UserRole.STUDENT]);
    if (!user.studentProfile) {
      return NextResponse.json({ error: "Ogrenci profili bulunamadi." }, { status: 400 });
    }

    const parsed = joinClassroomSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Gecersiz davet kodu." }, { status: 400 });
    }

    const inviteCode = parsed.data.inviteCode.trim().toUpperCase();
    const classroom = await prisma.classroom.findUnique({
      where: { inviteCode },
      include: { teacher: true },
    });

    if (!classroom || !classroom.inviteEnabled) {
      return NextResponse.json({ error: "Davet kodu gecersiz veya pasif." }, { status: 404 });
    }

    if (classroom.inviteExpiresAt && classroom.inviteExpiresAt.getTime() < Date.now()) {
      return NextResponse.json({ error: "Davet kodunun suresi dolmus." }, { status: 410 });
    }

    await prisma.$transaction(async (tx) => {
      await tx.classroomStudent.upsert({
        where: {
          classroomId_studentId: {
            classroomId: classroom.id,
            studentId: user.studentProfile!.id,
          },
        },
        update: {},
        create: {
          classroomId: classroom.id,
          studentId: user.studentProfile!.id,
        },
      });

      await tx.teacherStudent.upsert({
        where: {
          teacherId_studentId: {
            teacherId: classroom.teacherId,
            studentId: user.studentProfile!.id,
          },
        },
        update: {},
        create: {
          teacherId: classroom.teacherId,
          studentId: user.studentProfile!.id,
          isPrimary: true,
        },
      });

      await tx.studentProfile.update({
        where: { id: user.studentProfile!.id },
        data: { classroom: classroom.name, grade: classroom.grade ?? user.studentProfile!.grade },
      });
    });

    return NextResponse.json({
      message: "Sinifa katilim basarili.",
      classroom: {
        id: classroom.id,
        name: classroom.name,
        grade: classroom.grade,
      },
    });
  } catch (error) {
    const auth = parseAuthError(error);
    if (auth.status !== 500) {
      return NextResponse.json({ error: auth.message }, { status: auth.status });
    }

    console.error("Classroom join hatasi", error);
    return NextResponse.json({ error: "Sinifa katilim yapilamadi." }, { status: 500 });
  }
}
