# 🎓 PRIZMA - Akıllı Öğrenme Platformu

Eğitim teknolojisini yeniden tanımlayan AI-powered öğrenme yönetim sistemi. PRIZMA, öğrenci, öğretmen ve velileri birleştirerek kişiselleştirilmiş ve uyarlanabilir bir eğitim deneyimi sunuyor.

## ✨ Öne Çıkan Özellikler

- **🤖 AI-Destekli Socratic Chat**: Öğrencilerle etkileşimli sohbetler için yapılandırılmış dil modelleri
- **📊 Akıllı Görev Yönetimi**: Öğrenci ilerleme takibi ve otomatik soru analizi
- **📄 Belge İşleme**: PDF ve resim dosyalarından otomatik soru çıkarma (OCR + Vision API)
- **👥 Rol Tabanlı Sistem**: Admin, Öğretmen, Öğrenci ve Veli rolleri için optimize edilmiş arayüzler
- **🔗 Aile İşbirliği**: Veliler çocuklarının ilerleme durumunu gerçek zamanlı takip edebiliyor
- **🎨 Responsive & Modern Tasarım**: Framer Motion animasyonları ile dinamik kullanıcı deneyimi
- **🔐 Güvenli Kimlik Doğrulama**: JWT tabanlı oturum yönetimi ve veri şifreleme

## 🛠️ Teknoloji Stack

### Backend & Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) - React tabanlı tam yığın framework
- **Database**: [SQLite](https://www.sqlite.org/) - Kolay dağıtım için
- **ORM**: [Prisma 6.16.2](https://www.prisma.io/) - Tür güvenli veritabanı erişimi
- **Kimlik Doğrulama**: JWT + bcryptjs
- **API Client**: [jose](https://github.com/panva/jose) - JWT işlemleri

### AI & LLM
- **AI SDK**: [@ai-sdk/openai](https://sdk.vercel.ai/) - Vercel AI SDK
- **LLM**: OpenAI API (GPT modelleri destekli)
- **Streaming**: Sunucu tarafı event streaming

### Belge İşleme
- **PDF Parsing**: [pdf-parse](https://www.npmjs.com/package/pdf-parse)
- **OCR**: [Tesseract.js](https://tesseract.projectnaptha.com/)
- **İmaj İşleme**: [Sharp](https://sharp.pixelplumbing.com/)
- **Belge Dönüştürme**: [Mammoth](https://github.com/mwilson/mammoth.js) (DOCX desteği)

### UI & Styling
- **UI Components**: Custom React bileşenleri + Lucide React ikonları
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animasyonlar**: [Framer Motion](https://www.framer.com/motion/)
- **Utilities**: CVA (Class Variance Authority), clsx, tailwind-merge
- **Markdown Rendering**: [react-markdown](https://github.com/remarkjs/react-markdown)

### Geliştirme & Validation
- **Typing**: TypeScript
- **Linting**: ESLint
- **Validation**: [Zod](https://zod.dev/) - Şema doğrulaması

## 📋 Proje Yapısı

```
prizma-app/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── (marketing)/     # Pazarlama sayfaları
│   │   ├── app/             # Ana uygulama sayfaları
│   │   │   ├── student/     # Öğrenci dashboard
│   │   │   ├── teacher/     # Öğretmen dashboard
│   │   │   ├── parent/      # Veli dashboard
│   │   │   └── admin/       # Admin paneli
│   │   └── api/             # API routes
│   │       ├── auth/        # Kimlik doğrulama
│   │       ├── chat/        # AI chat API
│   │       ├── classrooms/  # Sınıf yönetimi
│   │       └── documents/   # Belge işleme
│   ├── components/          # Reusable React bileşenleri
│   │   ├── dashboard/
│   │   └── marketing/
│   ├── lib/                 # Yardımcı fonksiyonlar
│   │   ├── auth.ts         # Kimlik doğrulama mantığı
│   │   ├── pdf-to-image.ts # PDF dönüştürme
│   │   ├── vision-question-parser.ts # Vision API entegrasyonu
│   │   └── utils.ts
│   ├── types/               # TypeScript tipleri
│   └── data/                # Mock veri
├── prisma/                  # Veritabanı şeması
│   ├── schema.prisma       # Prisma şeması
│   ├── migrations/         # Veritabanı migrasyonları
│   └── seed.mjs            # Seed verisi
└── public/                  # Statik dosyalar
```

## 🚀 Hızlı Başlangıç

### Ön Koşullar
- Node.js 18+ ve npm/yarn
- OpenAI API anahtarı
- SQLite (paket içinde)

### Kurulum

1. **Repository'yi klonla:**
   ```bash
   git clone https://github.com/fatih-bulut/PRIZMA.git
   cd PRIZMA/prizma-app
   ```

2. **Bağımlılıkları yükle:**
   ```bash
   npm install
   ```

3. **Ortam değişkenlerini yapılandır:**
   ```bash
   cp .env.example .env.local
   ```
   
   `.env.local` dosyasını düzenle:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"

   # JWT
   JWT_SECRET="your-secret-key-min-32-chars"

   # OpenAI API
   OPENAI_API_KEY="sk-..."
   LLM_MODEL="gpt-4-turbo"

   # Vision (opsiyonel - belge taraması için)
   VISION_API_KEY="your-api-key"
   ```

4. **Veritabanını setup et:**
   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed  # (opsiyonel) Mock veri yükle
   ```

5. **Geliştirme sunucusunu başlat:**
   ```bash
   npm run dev
   ```

   Tarayıcında açıl: http://localhost:3000

## 📖 Kullanım

### Öğretmen Akışı
1. Hesap oluştur veya giriş yap (Öğretmen rolü)
2. Sınıf oluştur ve öğrencileri ekle
3. Görevler oluştur veya belge yükle
4. Öğrenci ilerleme durumunu izle

### Öğrenci Akışı
1. Sınıfa katıl (Öğretmen kodunu kullan)
2. Görevleri görüntüle ve tamamla
3. AI Chat ile Socratic yöntemi desteği al
4. İlerleme izle

### Veli Akışı
1. Hesap oluştur
2. Çocuğun profili ile bağlantı kur
3. Öğrenme ilerleme durumunu takip et

## 🔧 Geliştirme

### Kullanılabilir Komutlar

```bash
# Geliştirme
npm run dev         # Geliştirme sunucusu başlat (hot-reload ile)

# Build & Production
npm run build       # Production build oluştur
npm start          # Production modunda başlat

# Veritabanı
npm run db:generate     # Prisma istemcisini oluştur
npm run db:migrate      # Migrasyonları uygula
npm run db:seed         # Seed verilerini yükle
npm run db:studio       # Prisma Studio'yu aç (GUI)

# Linting
npm run lint        # ESLint çalıştır
```

### Ortam Değişkenleri

| Değişken | Açıklama | Gerekli |
|----------|----------|---------|
| `DATABASE_URL` | SQLite veritabanı dosyası yolu | ✅ |
| `JWT_SECRET` | JWT imzalama anahtarı (min 32 char) | ✅ |
| `OPENAI_API_KEY` | OpenAI API anahtarı | ✅ |
| `LLM_MODEL` | Kullanılacak LLM modeli (gpt-4, gpt-3.5-turbo vb.) | ✅ |
| `VISION_API_KEY` | Belge analiz için Vision API anahtarı | ❌ |

## 🗄️ Veritabanı Şeması

Ana varlıklar:

- **User**: Tüm kullanıcılar (Admin, Öğretmen, Öğrenci, Veli)
- **StudentProfile**: Öğrenci özgü bilgiler
- **TeacherProfile**: Öğretmen özgü bilgiler
- **ParentProfile**: Veli özgü bilgiler
- **Classroom**: Sınıflar
- **Assignment**: Görevler
- **Question**: Sorular
- **TaskAttempt**: Görev denemeleri
- **Chat**: Chat geçmişi

Şema detayları: [prisma/schema.prisma](prisma/schema.prisma)

## 🐛 Bilinen Sorunlar & İpuçları

- **Prisma sürümü**: Proje Prisma 6.16.2 ile test edilmiştir. Daha yeni sürümlerde schema hataları oluşabilir.
- **LLM Model değişikliği**: `LLM_MODEL` değiştirdikten sonra dev sunucusunu yeniden başlat.
- **Chat API**: Sunucu tarafından gönderilen text event'lerinden sadece text kısmı UI'de render edilir.

## 🤝 Katkı Yapma

Katkılarınız çok hoştur! Lütfen:

1. Fork et
2. Özellik branşı oluştur (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit et (`git commit -m 'Add some AmazingFeature'`)
4. Branşa push et (`git push origin feature/AmazingFeature`)
5. Pull Request aç

## 📄 Lisans

Bu proje MIT Lisansı altında dağıtılmaktadır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 📧 İletişim

**Proje Yöneticisi**: Fatih Bulut  
**Email**: fatih.bulut@example.com  
**GitHub**: [@fatih-bulut](https://github.com/fatih-bulut)

---

<div align="center">

**[Canlı Demo](https://prizma.example.com)** • **[Dokümantasyon](https://docs.prizma.example.com)** • **[Sorun Bildir](https://github.com/fatih-bulut/PRIZMA/issues)**

Eğitim teknolojisinin geleceği ✨

</div>
