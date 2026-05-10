import bcrypt from "bcryptjs";
import { PrismaClient, UserRole, AssignmentStatus, TaskStatus, AttemptSource, ChatActorRole, FocusLevel } from "@prisma/client";

const prisma = new PrismaClient();

async function upsertUser({ email, fullName, role, password }) {
  const passwordHash = await bcrypt.hash(password, 12);

  return prisma.user.upsert({
    where: { email },
    update: { fullName, role, passwordHash, isActive: true },
    create: { email, fullName, role, passwordHash },
  });
}

async function main() {
  const teacherUser = await upsertUser({
    email: "ogretmen@prizma.local",
    fullName: "Ayse Demir",
    role: UserRole.TEACHER,
    password: "123456",
  });

  const parentUser = await upsertUser({
    email: "veli@prizma.local",
    fullName: "Mehmet Yilmaz",
    role: UserRole.PARENT,
    password: "123456",
  });

  const studentUser = await upsertUser({
    email: "ogrenci@prizma.local",
    fullName: "Elif Yilmaz",
    role: UserRole.STUDENT,
    password: "123456",
  });

  const teacherProfile = await prisma.teacherProfile.upsert({
    where: { userId: teacherUser.id },
    update: { department: "Sayisal", branch: "Matematik" },
    create: { userId: teacherUser.id, department: "Sayisal", branch: "Matematik" },
  });

  const parentProfile = await prisma.parentProfile.upsert({
    where: { userId: parentUser.id },
    update: { phone: "+90 555 555 55 55" },
    create: { userId: parentUser.id, phone: "+90 555 555 55 55" },
  });

  const studentProfile = await prisma.studentProfile.upsert({
    where: { userId: studentUser.id },
    update: { grade: 8, school: "Prizma Ortaokulu", classroom: "8-A", linkCode: "STU-ELIF-1001" },
    create: { userId: studentUser.id, grade: 8, school: "Prizma Ortaokulu", classroom: "8-A", linkCode: "STU-ELIF-1001" },
  });

  await prisma.teacherStudent.upsert({
    where: {
      teacherId_studentId: {
        teacherId: teacherProfile.id,
        studentId: studentProfile.id,
      },
    },
    update: { isPrimary: true },
    create: {
      teacherId: teacherProfile.id,
      studentId: studentProfile.id,
      isPrimary: true,
    },
  });

  await prisma.parentStudent.upsert({
    where: {
      parentId_studentId: {
        parentId: parentProfile.id,
        studentId: studentProfile.id,
      },
    },
    update: { relation: "Baba" },
    create: {
      parentId: parentProfile.id,
      studentId: studentProfile.id,
      relation: "Baba",
    },
  });

  const classroom = await prisma.classroom.upsert({
    where: { id: "class-8a" },
    update: {
      name: "8-A Matematik",
      inviteCode: "CLS8A2026",
      inviteEnabled: true,
      inviteExpiresAt: null,
    },
    create: {
      id: "class-8a",
      teacherId: teacherProfile.id,
      inviteCode: "CLS8A2026",
      name: "8-A Matematik",
      grade: 8,
      description: "Temel matematik ve problem cozum sinifi",
      inviteEnabled: true,
      inviteExpiresAt: null,
    },
  });

  await prisma.classroomStudent.upsert({
    where: {
      classroomId_studentId: {
        classroomId: classroom.id,
        studentId: studentProfile.id,
      },
    },
    update: {},
    create: {
      classroomId: classroom.id,
      studentId: studentProfile.id,
    },
  });

  const topic = await prisma.topic.upsert({
    where: { subject_name: { subject: "Matematik", name: "Kesirler" } },
    update: { description: "Kesirlerde toplama, cikarma, carpma" },
    create: {
      subject: "Matematik",
      name: "Kesirler",
      description: "Kesirlerde toplama, cikarma, carpma",
    },
  });

  const assignment = await prisma.assignment.create({
    data: {
      classroomId: classroom.id,
      createdById: teacherUser.id,
      title: "Kesirler Tekrar Odevi",
      description: "Kesirler konusunda 10 soru coz",
      status: AssignmentStatus.PUBLISHED,
      tasks: {
        create: [
          {
            topicId: topic.id,
            title: "Kesirlerde toplama sorulari",
            description: "5 soru",
            orderIndex: 1,
          },
          {
            topicId: topic.id,
            title: "Kesirlerde carpma sorulari",
            description: "5 soru",
            orderIndex: 2,
          },
        ],
      },
    },
    include: { tasks: true },
  });

  await prisma.assignmentStudent.upsert({
    where: {
      assignmentId_studentId: {
        assignmentId: assignment.id,
        studentId: studentProfile.id,
      },
    },
    update: {},
    create: {
      assignmentId: assignment.id,
      studentId: studentProfile.id,
    },
  });

  for (const [index, task] of assignment.tasks.entries()) {
    await prisma.studentTaskProgress.upsert({
      where: {
        studentId_taskId: {
          studentId: studentProfile.id,
          taskId: task.id,
        },
      },
      update: {
        status: index === 0 ? TaskStatus.COMPLETED : TaskStatus.IN_PROGRESS,
        score: index === 0 ? 80 : 50,
      },
      create: {
        studentId: studentProfile.id,
        taskId: task.id,
        status: index === 0 ? TaskStatus.COMPLETED : TaskStatus.IN_PROGRESS,
        score: index === 0 ? 80 : 50,
        completedAt: index === 0 ? new Date() : null,
      },
    });
  }

  const question = await prisma.question.create({
    data: {
      topicId: topic.id,
      authoredById: teacherUser.id,
      stem: "1/2 + 1/4 isleminin sonucu nedir?",
      answerKey: "3/4",
      difficulty: 2,
    },
  });

  const chat = await prisma.supportChat.create({
    data: {
      studentId: studentProfile.id,
      topicId: topic.id,
      title: "Kesirlerde yardim",
      modelName: "gemma4:e4b",
      supportSummary: "Ogrenci payda esitlemede yardim aldi.",
      messages: {
        create: [
          {
            actorRole: ChatActorRole.USER,
            content: "Kesirleri toplarken neden payda esitliyoruz?",
          },
          {
            actorRole: ChatActorRole.ASSISTANT,
            content: "Ayni butunun esit parcasi olmadan toplama yapamayiz.",
          },
        ],
      },
    },
  });

  await prisma.questionAttempt.create({
    data: {
      studentId: studentProfile.id,
      questionId: question.id,
      selectedAnswer: "3/4",
      isCorrect: true,
      source: AttemptSource.CHAT,
      elapsedSeconds: 45,
      hintUsed: true,
      aiSupportUsed: true,
      supportChatId: chat.id,
    },
  });

  await prisma.topicProgress.upsert({
    where: {
      studentId_topicId: {
        studentId: studentProfile.id,
        topicId: topic.id,
      },
    },
    update: {
      mastery: 0.62,
      solvedCount: 1,
      correctCount: 1,
      weakSignal: false,
      lastWorkedAt: new Date(),
    },
    create: {
      studentId: studentProfile.id,
      topicId: topic.id,
      mastery: 0.62,
      solvedCount: 1,
      correctCount: 1,
      weakSignal: false,
      lastWorkedAt: new Date(),
    },
  });

  const focusSession = await prisma.focusSession.create({
    data: {
      studentId: studentProfile.id,
      focusLevel: FocusLevel.MEDIUM,
      distractionCount: 2,
      attentionScore: 0.68,
      summary: "20 dakikalik calismada ara ara dikkat daginimi gozlendi.",
      endedAt: new Date(),
    },
  });

  await prisma.visionFocusEvent.createMany({
    data: [
      {
        studentId: studentProfile.id,
        focusSessionId: focusSession.id,
        confidence: 0.81,
        eyeContact: true,
        isDistracted: false,
        postureLabel: "upright",
        frameSource: "webcam",
        notes: "Odakli",
      },
      {
        studentId: studentProfile.id,
        focusSessionId: focusSession.id,
        confidence: 0.73,
        eyeContact: false,
        isDistracted: true,
        postureLabel: "looking_away",
        frameSource: "webcam",
        notes: "Ekrandan uzaklasti",
      },
    ],
  });

  console.log("Seed tamamlandi. Ornek hesaplar:");
  console.log("- ogretmen@prizma.local / 123456");
  console.log("- veli@prizma.local / 123456");
  console.log("- ogrenci@prizma.local / 123456");
  console.log("- Sinif davet kodu: CLS8A2026");
  console.log("- Ogrenci veli baglanti kodu: STU-ELIF-1001");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
