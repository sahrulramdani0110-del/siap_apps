# SIAP Frontend — Web (Next.js + PWA)

Frontend web untuk Sistem Informasi Arsip Pesantren.

## Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand (auth) + React state (data)
- **Forms**: React Hook Form + Zod
- **HTTP**: Axios (dengan auto-refresh token interceptor)
- **PWA**: Custom Service Worker (offline + installable + push notification)
- **Upload**: react-dropzone (drag & drop — platform-specific web feature)

## Struktur Folder
```
src/
├── app/
│   ├── layout.tsx          # Root layout + font + Toaster
│   ├── globals.css         # Tailwind + komponen kustom
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/page.tsx  # Beranda + statistik
│   └── arsip/
│       ├── page.tsx        # Daftar + filter + search
│       └── baru/page.tsx   # Form buat arsip + upload
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Topbar.tsx      # Notifikasi bell
│   │   └── DashboardLayout.tsx
│   ├── arsip/
│   │   ├── ArsipCard.tsx   # Baris arsip interaktif
│   │   └── UploadDropzone.tsx  # Drag & drop (PWA/web feature)
│   └── ui/
│       └── PWABanner.tsx   # Install prompt + offline indicator
├── hooks/
│   ├── useArsip.ts
│   ├── useNotifikasi.ts
│   └── usePWA.ts           # Service worker + install + offline
├── lib/
│   ├── api.ts              # Axios + auto-refresh interceptor
│   └── utils.ts
├── store/
│   └── auth.store.ts       # Zustand persisted auth
└── types/index.ts
```

## Platform-Specific Features (Web)
1. **PWA Installable** — manifest.json + service worker, bisa di-install ke home screen
2. **Offline Support** — cache-first strategy, daftar arsip tetap tampil tanpa internet
3. **Drag & Drop Upload** — react-dropzone dengan progress bar per file
4. **Web Push Notification** — service worker menangani push event dari backend
5. **Background Sync** — upload yang gagal saat offline akan di-retry saat online

## Cara Menjalankan
```bash
cp .env.example .env.local
npm install
npm run dev        # Development
npm run build      # Production build
npm start          # Production server
```

## Catatan
- Tambahkan icon PWA di `public/icons/icon-192.png` dan `icon-512.png`
- Service worker aktif di production build (Next.js)
- Token JWT disimpan di localStorage + auto-refresh via Axios interceptor
