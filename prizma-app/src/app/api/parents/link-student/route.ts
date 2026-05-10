import { UserRole } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, parseAuthError } from "@/lib/session-user";

const parentLinkSchema = z.object({
  studentLinkCode: z.string().min(6).max(50),
  relation: z.string().max(40).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req, [UserRole.PARENT]);
    if (!user.parentProfile) {
      return NextResponse.json({ error: "Veli profili bulunamadi." }, { status: 400 });
    }

    const parsed = parentLinkSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Gecersiz ogrenci baglanti kodu." }, { status: 400 });
    }

    const studentLinkCode = parsed.data.studentLinkCode.trim();
    const relation = parsed.data.relation?.trim() || "Veli";

    const student = await prisma.studentProfile.findUnique({
      where: { linkCode: studentLinkCode },
      include: { user: { select: { fullName: true } } },
    });

    if (!student) {
      return NextResponse.json({ error: "Ogrenci baglanti kodu bulunamadi." }, { status: 404 });
    }

    const link = await prisma.parentStudent.upsert({
      where: {
        parentId_studentId: {
          parentId: user.parentProfile.id,
          studentId: student.id,
        },
      },
      update: { relation },
      create: {
        parentId: user.parentProfile.id,
        studentId: student.id,
        relation,
      },
    });

    return NextResponse.json({
      message: "Ogrenci-veli baglantisi kuruldu.",
      link: {
        id: link.id,
        relation: link.relation,
      },
      student: {
        id: student.id,
        fullName: student.user.fullName,
        grade: student.grade,
      },
    });
  } catch (error) {
    const auth = parseAuthError(error);
    if (auth.status !== 500) {
      return NextResponse.json({ error: auth.message }, { status: auth.status });
    }

    console.error("Parent link student hatasi", error);
    return NextResponse.json({ error: "Baglanti kurulamadi." }, { status: 500 });
  }
}
