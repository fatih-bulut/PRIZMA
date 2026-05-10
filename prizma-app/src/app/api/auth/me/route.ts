import { NextRequest, NextResponse } from "next/server";

import { getTokenFromRequest, verifyAuthToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const token = getTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: "Yetkilendirme gerekli." }, { status: 401 });
    }

    const payload = await verifyAuthToken(token);

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
        isActive: true,
        studentProfile: {
          select: {
            id: true,
            grade: true,
            school: true,
            classroom: true,
            linkCode: true,
            classroomMembers: {
              select: {
                classroom: {
                  select: {
                    id: true,
                    name: true,
                    grade: true,
                  },
                },
              },
            },
          },
        },
        teacherProfile: {
          select: {
            id: true,
            department: true,
            branch: true,
            classrooms: {
              select: {
                id: true,
                name: true,
                grade: true,
                inviteCode: true,
                inviteEnabled: true,
                inviteExpiresAt: true,
              },
              orderBy: { createdAt: "desc" },
            },
          },
        },
        parentProfile: {
          select: {
            id: true,
            phone: true,
            studentLinks: {
              select: {
                relation: true,
                student: {
                  select: {
                    id: true,
                    grade: true,
                    user: { select: { fullName: true } },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!user || !user.isActive) {
      return NextResponse.json({ error: "Kullanici bulunamadi veya pasif." }, { status: 401 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("Me API hatasi", error);
    return NextResponse.json({ error: "Oturum dogrulanamadi." }, { status: 401 });
  }
}
