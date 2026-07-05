# Frontend Notes — JobBoard

Catatan teknis arsitektur, keputusan desain, dan hal penting di sisi Next.js.

---

## Struktur Folder

```
src/
├── app/                        # Next.js App Router
│   ├── (auth)/                 # Route group — tidak muncul di URL
│   │   ├── layout.tsx          # Layout auth (centered card)
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/            # Route group — tidak muncul di URL
│   │   ├── layout.tsx          # Navbar dashboard + logout
│   │   ├── loading.tsx         # Skeleton saat navigasi
│   │   ├── employer/
│   │   │   ├── page.tsx        # Dashboard employer
│   │   │   └── jobs/
│   │   │       ├── create/page.tsx
│   │   │       └── [id]/
│   │   │           ├── edit/page.tsx
│   │   │           └── applicants/page.tsx
│   │   └── jobseeker/
│   │       ├── page.tsx        # Dashboard jobseeker
│   │       └── profile/page.tsx
│   ├── jobs/
│   │   └── [id]/
│   │       ├── page.tsx        # Detail job (Server Component)
│   │       ├── apply/page.tsx  # Form apply
│   │       ├── loading.tsx
│   │       └── not-found.tsx
│   ├── layout.tsx              # Root layout (metadata, Toaster)
│   ├── page.tsx                # Home (Server Component)
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
│
├── components/
│   ├── forms/
│   │   └── JobForm.tsx         # Shared form employer (create & edit)
│   ├── jobs/
│   │   ├── ApplyButton.tsx     # Auth-aware apply button
│   │   ├── FilterBar.tsx       # Client Component filter + search
│   │   ├── JobCard.tsx         # Card satu job
│   │   ├── JobCardSkeleton.tsx # Loading skeleton
│   │   └── JobList.tsx         # Server Component list jobs
│   └── ui/
│       ├── Navbar.tsx          # Navbar responsif
│       ├── Pagination.tsx      # Pagination URL-based
│       └── StatusBadge.tsx     # Badge status lamaran
│
├── hooks/
│   └── useAuth.ts              # useRequireAuth — proteksi + role redirect
│
├── lib/
│   ├── axios.ts                # Axios instance + interceptors
│   └── jobs.ts                 # Fetch helper (Server Component safe)
│
├── store/
│   └── authStore.ts            # Zustand auth store (dengan persist)
│
├── types/
│   └── index.ts                # Semua TypeScript types
│
└── middleware.ts               # Route protection (server-side)
```

---

## Auth Flow — Dua Lapis

Auth bekerja di dua tempat berbeda dengan tujuan berbeda:

```
LOGIN
  │
  ├── simpan token ke localStorage   → dipakai Axios interceptor
  │                                    untuk attach Authorization header
  │
  └── simpan token ke cookie         → dipakai middleware.ts (server-side)
                                       untuk redirect sebelum halaman render
```

**Kenapa dua tempat?**
- `localStorage` — hanya bisa diakses di browser (Client Component). Axios butuh ini untuk kirim request ke API.
- `cookie` — bisa dibaca Next.js middleware di server sebelum halaman di-render. Tanpa ini, middleware tidak bisa cek apakah user sudah login.

**Logout:**
```ts
localStorage.removeItem('token')         // hapus dari Axios
document.cookie = 'token=; max-age=0'   // hapus dari middleware
```

---

## Server Component vs Client Component

| File | Tipe | Alasan |
|------|------|--------|
| `app/page.tsx` | Server | Fetch jobs di server, SEO optimal |
| `JobList.tsx` | Server | Fetch + render list di server |
| `FilterBar.tsx` | Client | Butuh `useSearchParams`, interaktif |
| `Navbar.tsx` | Client | Butuh auth state (Zustand) |
| `ApplyButton.tsx` | Client | Butuh auth state |
| `Pagination.tsx` | Client | Butuh `useRouter` |
| `jobs/[id]/page.tsx` | Server | SEO, data fetching |
| `jobs/[id]/apply/page.tsx` | Client | Form + upload file |
| Semua dashboard pages | Client | Butuh `useEffect` + API calls |

**Aturan umum yang dipakai:**
- Halaman yang butuh data publik + SEO → Server Component
- Halaman yang butuh interaksi user, state, atau auth → Client Component
- Komponen yang hanya render UI statis → Server Component (default)

---

## Next.js 16 — Breaking Changes yang Berlaku

### 1. `params` adalah Promise
```tsx
// ❌ Next.js 14 (lama)
export default function Page({ params }: { params: { id: string } }) {
  const { id } = params
}

// ✓ Next.js 16 (benar)
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
}
```

### 2. `searchParams` adalah Promise
```tsx
// ✓ Next.js 16
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const params = await searchParams
}
```

### 3. `fetch` tidak di-cache by default
```ts
// ❌ Next.js 14 — di-cache otomatis
fetch(url)

// ✓ Next.js 16 — harus eksplisit
fetch(url, { next: { revalidate: 60 } })  // ISR: revalidasi tiap 60 detik
fetch(url, { cache: 'no-store' })          // selalu fresh
```

### 4. `metadata` tidak bisa di Client Component
```tsx
// ❌ Error build
'use client'
export const metadata = { title: '...' }  // tidak bisa

// ✓ Solusi: pisah ke layout.tsx (Server Component) atau generateMetadata
export async function generateMetadata({ params }) {
  const { id } = await params
  return { title: `Job ${id}` }
}
```

---

## State Management — Zustand

`authStore.ts` menyimpan: `user`, `token`, `isAuthenticated`

Pakai middleware `persist` — data otomatis disimpan ke localStorage dengan key `auth-storage`. Survive halaman refresh.

```ts
// Cara pakai di komponen
const { user, isAuthenticated, logout } = useAuthStore()

// Ambil satu field saja (lebih efisien, hindari re-render)
const setAuth = useAuthStore((s) => s.setAuth)
```

**Setelah login berhasil:**
```ts
setAuth(user, token)                    // update Zustand + localStorage
document.cookie = `token=${token}`      // update cookie untuk middleware
```

---

## Form Handling — React Hook Form + Zod

Pattern yang dipakai di semua form:

```ts
const schema = z.object({ ... })
type FormData = z.infer<typeof schema>   // type otomatis dari schema

const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
  resolver: zodResolver(schema),
})
```

**Input number (salary):**
Zod `z.number()` + `register('field', { valueAsNumber: true })` — input HTML tetap `type="number"`, tapi nilai yang masuk ke form sudah number, bukan string.

**Upload file:**
Zod `.refine()` dipakai untuk validasi custom:
```ts
z.any()
  .refine((f) => f?.[0], 'File wajib')
  .refine((f) => f?.[0]?.type === 'application/pdf', 'Harus PDF')
  .refine((f) => f?.[0]?.size <= 2 * 1024 * 1024, 'Max 2MB')
```

---

## Data Fetching Pattern

### Server Component (halaman publik)
```ts
// lib/jobs.ts — bisa dipakai di Server Component
const res = await fetch(`${API_URL}/jobs`, { next: { revalidate: 60 } })
```

### Client Component (halaman dashboard)
```ts
// pakai Axios instance yang sudah ada interceptor
useEffect(() => {
  api.get('/my-applications').then((res) => setData(res.data))
}, [])
```

Tidak pakai SWR/React Query — cukup `useEffect` + Axios karena data dashboard tidak perlu polling atau cache kompleks.

---

## URL-Based Filter (FilterBar)

Filter bekerja via URL search params, bukan state lokal:

```
/?search=laravel&type=remote&category=Engineering&page=2
```

**Kenapa URL-based?**
- Bisa di-share/bookmark
- Back/forward browser tetap benar
- Server Component bisa baca filter dan fetch data yang tepat tanpa client-side filtering

```ts
// update filter → push ke URL
const params = new URLSearchParams(searchParams.toString())
params.set('type', value)
router.push(`/?${params.toString()}`)

// Server Component baca filter dari searchParams prop
const data = await getJobs(await searchParams)
```

---

## Optimistic Update (Applicants Page)

Status pelamar diupdate di UI sebelum response API kembali:

```ts
// 1. Update state lokal langsung
setApplications((prev) => ({
  ...prev,
  data: prev.data.map((a) => a.id === appId ? { ...a, status } : a),
}))

// 2. Kirim ke API
await api.patch(`/applications/${appId}/status`, { status })

// Jika API error → tampil toast error (state sudah terlanjur berubah)
// Untuk app portofolio ini cukup, production perlu rollback state jika gagal
```

---

## Environment Variables

```bash
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Prefix `NEXT_PUBLIC_` — variabel ini aman diekspos ke browser. Jangan simpan secret di sini.

---

## Dependency List

| Package | Kegunaan |
|---------|----------|
| `axios` | HTTP client dengan interceptor |
| `zustand` | State management ringan |
| `react-hook-form` | Form handling performa tinggi |
| `@hookform/resolvers` | Integrasi Zod dengan RHF |
| `zod` | Schema validation |
| `sonner` | Toast notification |
| `use-debounce` | Debounce search input |
