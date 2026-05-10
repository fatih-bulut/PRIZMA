# PRIZMA App

PRIZMA, ogrenci-ogretmen-veli akislarini ve AI destekli ogrenme surecini hedefleyen bir Next.js uygulamasidir.

## Yerel Calistirma

1. Bagimliliklari kur:

```bash
npm install
```

2. Ortam degiskenlerini ayarla:

- .env.example dosyasini baz al.
- En az su degiskenler dolu olmali:
	- DATABASE_URL="file:./dev.db"
	- JWT_SECRET="guclu-bir-gizli-anahtar"

3. Veritabanini olustur:

```bash
npm run db:migrate
```

4. Ornek verileri yukle:

```bash
npm run db:seed
```

5. Uygulamayi baslat:

```bash
npm run dev
```

## Veritabani Kapsami

Prisma semasi su ana alanlari kapsar:

- Roller: ADMIN, TEACHER, STUDENT, PARENT
- Profiller: StudentProfile, TeacherProfile, ParentProfile
- Iliskiler: TeacherStudent, ParentStudent, ClassroomStudent
- Akademik akis: Assignment, AssignmentTask, StudentTaskProgress
- Soru takibi: Question, QuestionAttempt, TopicProgress
- AI sohbet destegi: SupportChat, ChatMessage
- Odak/goruntu isleme takipleri: FocusSession, VisionFocusEvent

## Auth API Uclari

- POST /api/auth/register
	- body: { email, fullName, password, role }
	- role: STUDENT | TEACHER | PARENT
- POST /api/auth/login
	- body: { email, password }
- GET /api/auth/me
	- header: Authorization: Bearer <token> veya auth_token cookie
- POST /api/auth/logout

## Ornek Hesaplar

Seed sonrasi olusan hesaplar:

- ogretmen@prizma.local / 123456
- veli@prizma.local / 123456
- ogrenci@prizma.local / 123456

## Yararli Komutlar

```bash
npm run db:migrate
npm run db:generate
npm run db:seed
npm run db:studio
```
