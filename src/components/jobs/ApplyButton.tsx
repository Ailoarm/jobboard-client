'use client'

import { useAuthStore } from '@/store/authStore'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function ApplyButton({ jobId }: { jobId: number }) {
  const { isAuthenticated, user } = useAuthStore()
  const router = useRouter()

  if (!isAuthenticated) {
    return (
      <Link
        href="/login"
        className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
      >
        Masuk untuk Melamar
      </Link>
    )
  }

  if (user?.role === 'employer') {
    return null
  }

  return (
    <Link
      href={`/jobs/${jobId}/apply`}
      className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
    >
      Lamar Sekarang
    </Link>
  )
}
