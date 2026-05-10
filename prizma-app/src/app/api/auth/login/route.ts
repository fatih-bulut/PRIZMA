import { NextResponse } from "next/server";
import { z } from "zod";

import { authCookie, comparePassword, signAuthToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const parsed = loginSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Gecersiz giris verisi.", issues: parsed.error.flatten() }, { status: 400 });
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive) {
      return NextResponse.json({ error: "E-posta veya sifre hatali." }, { status: 401 });
    }

    const validPassword = await comparePassword(password, user.passwordHash);
    if (!validPassword) {
      return NextResponse.json({ error: "E-posta veya sifre hatali." }, { status: 401 });
    }

    const token = await signAuthToken({ userId: user.id, email: user.email, role: user.role });

    const response = NextResponse.json({
      message: "Giris basarili.",
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    });

    response.cookies.set(authCookie.name, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: authCookie.maxAge,
    });

    return response;
  } catch (error) {
    console.error("Login API hatasi", error);
    return NextResponse.json({ error: "Giris yapilamadi." }, { status: 500 });
  }
}
