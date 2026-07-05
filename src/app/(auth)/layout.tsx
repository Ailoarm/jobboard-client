import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'JobBoard — Masuk atau Daftar',
  description: 'Masuk atau buat akun JobBoard untuk melamar pekerjaan atau memposting lowongan.',
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">{children}</div>
    </div>
  )
}
