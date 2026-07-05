@AGENTS.md

# JobBoard Frontend — Next.js 16

Frontend untuk platform job board. Mengonsumsi API Laravel di `localhost:8000`.

## Stack

- **Next.js 16** + TypeScript + Tailwind CSS + App Router
- **Zustand** — auth state (persist ke localStorage)
- **Axios** — HTTP client dengan interceptor token
- **React Hook Form + Zod** — form validation
- **Sonner** — toast notification
- **use-debounce** — debounce search input

## Menjalankan Lokal

```bash
npm run dev       # dev server di localhost:3000
npm run build     # production build (jalankan ini untuk cek error)
npx tsc --noEmit  # TypeScript check saja
```

Pastikan `backend` sudah jalan di `localhost:8000` sebelum dev frontend.

## Environment

```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Struktur Penting

```
src/
├── app/                        # routing (App Router)
│   ├── (auth)/                 # /login, /register
│   ├── (dashboard)/            # /dashboard/employer, /dashboard/jobseeker
│   │   └── employer/jobs/[id]/ # /applicants, /edit
│   ├── jobs/[id]/              # detail job + /apply
│   ├── layout.tsx              # root layout + Toaster
│   ├── page.tsx                # home (Server Component)
│   ├── error.tsx               # global error boundary
│   ├── not-found.tsx           # global 404
│   └── loading.tsx             # global loading
│
├── components/
│   ├── forms/JobForm.tsx       # shared form create/edit job
│   ├── jobs/                   # JobCard, FilterBar, JobList, ApplyButton, Skeleton
│   └── ui/                     # Navbar, Pagination, StatusBadge
│
├── hooks/useAuth.ts            # useRequireAuth(role?) → redirect jika tidak auth
├── lib/axios.ts                # Axios instance + interceptors
├── lib/jobs.ts                 # fetch helper (Server Component safe, pakai native fetch)
├── store/authStore.ts          # Zustand auth store
├── types/index.ts              # semua TypeScript types
└── middleware.ts               # cek cookie token, redirect ke /login
```

## Routes

| Route | Tipe | Auth |
|-------|------|------|
| `/` | Server Component | publik |
| `/login` | Client | publik |
| `/register` | Client | publik |
| `/jobs/[id]` | Server Component | publik |
| `/jobs/[id]/apply` | Client | jobseeker |
| `/dashboard/jobseeker` | Client | jobseeker |
| `/dashboard/jobseeker/profile` | Client | jobseeker |
| `/dashboard/employer` | Client | employer |
| `/dashboard/employer/jobs/create` | Client | employer |
| `/dashboard/employer/jobs/[id]/edit` | Client | employer |
| `/dashboard/employer/jobs/[id]/applicants` | Client | employer |

## Auth Flow

Token disimpan di **dua tempat** dengan tujuan berbeda:

```
login berhasil
  ├── localStorage('token')   → dibaca Axios interceptor untuk Authorization header
  └── cookie('token')         → dibaca middleware.ts (server-side) untuk redirect
```

Saat logout, hapus keduanya:
```ts
localStorage.removeItem('token')
document.cookie = 'token=; path=/; max-age=0'
```

Proteksi route ada di `middleware.ts` — cek cookie. Proteksi role ada di `useRequireAuth` hook — cek Zustand store.

## Konvensi Kode

- **Server Component** — halaman publik yang butuh SEO atau fetch di server
- **Client Component** (`'use client'`) — halaman yang butuh state, hooks, atau interaksi
- Fetch di Server Component pakai `lib/jobs.ts` (native `fetch` + `revalidate`)
- Fetch di Client Component pakai `lib/axios.ts` (Axios + interceptor)
- `params` dan `searchParams` di Next.js 16 adalah **Promise** — selalu `await`
- `metadata` tidak bisa di-export dari file `'use client'` — taruh di layout atau `generateMetadata`
- Form validasi selalu pakai Zod schema + `zodResolver`
- Input number pakai `register('field', { valueAsNumber: true })` bukan `z.coerce`

## Zustand Auth Store

```ts
// baca state
const { user, isAuthenticated, token } = useAuthStore()

// aksi
const setAuth = useAuthStore((s) => s.setAuth)    // setelah login
const logout  = useAuthStore((s) => s.logout)     // setelah logout
const fetchMe = useAuthStore((s) => s.fetchMe)    // refresh user data
```

State di-persist ke localStorage dengan key `auth-storage` — survive page refresh.

## Proteksi Halaman

```ts
// di Client Component — redirect otomatis jika tidak auth atau role salah
const { user } = useRequireAuth('employer')   // hanya employer
const { user } = useRequireAuth('jobseeker')  // hanya jobseeker
const { user } = useRequireAuth()             // semua role yang sudah login
```

## Filter Jobs (URL-based)

Filter bekerja via URL search params — bukan state lokal:
```
/?search=laravel&type=remote&category=Engineering&page=2
```

`FilterBar` (Client Component) update URL → Server Component re-fetch dengan params baru.

## Dokumentasi Lengkap

- `FRONTEND_NOTES.md` — arsitektur detail, pattern, keputusan desain
