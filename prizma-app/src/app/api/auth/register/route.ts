import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";

import { authCookie, hashPassword, signAuthToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const registerSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(2).max(100),
  password: z.string().min(6).max(128),
  role: z.enum([UserRole.STUDENT, UserRole.TEACHER, UserRole.PARENT]),
});

export async function POST(req: Request) {
  try {
    const parsed = registerSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Gecersiz kayit verisi.", issues: parsed.error.flatten() }, { status: 400 });
    }

    const { email, fullName, password, role } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Bu e-posta zaten kayitli." }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.$transaction(async (tx) => {
      const createdUser = await tx.user.create({
        data: {
          email,
          fullName,
          passwordHash,
          role,
        },
      });

      if (role === UserRole.STUDENT) {
        await tx.studentProfile.create({ data: { userId: createdUser.id } });
      }

      if (role === UserRole.TEACHER) {
        await tx.teacherProfile.create({ data: { userId: createdUser.id } });
      }

      if (role === UserRole.PARENT) {
        await tx.parentProfile.create({ data: { userId: createdUser.id } });
      }

      return createdUser;
    });

    const token = await signAuthToken({ userId: user.id, email: user.email, role: user.role });

    const response = NextResponse.json(
      {
        message: "Kayit basarili.",
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role,
        },
      },
      { status: 201 },
    );

    response.cookies.set(authCookie.name, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: authCookie.maxAge,
    });

    return response;
  } catch (error) {
    console.error("Register API hatasi", error);
    return NextResponse.json({ error: "Kayit olusturulamadi." }, { status: 500 });
  }
}
