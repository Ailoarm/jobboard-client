'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { useRequireAuth } from '@/hooks/useAuth'
import JobForm, { JobFormData } from '@/components/forms/JobForm'
import api from '@/lib/axios'

export default function CreateJobPage() {
  const { isLoading } = useRequireAuth('employer')
  const router = useRouter()

  if (isLoading) return null

  const onSubmit = async (data: JobFormData) => {
    try {
      await api.post('/jobs', data)
      toast.success('Lowongan berhasil dibuat!')
      router.push('/employer')
    } catch (err: any) {
      const errors = err.response?.data?.errors
      if (errors) {
        const first = Object.values(errors)[0] as string[]
        toast.error(first[0])
      } else {
        toast.error(err.response?.data?.message || 'Gagal membuat lowongan')
      }
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link href="/employer" className="text-sm text-blue-600 hover:underline">&larr; Kembali ke dashboard</Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-3">Buat Lowongan Baru</h1>
      </div>
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <JobForm onSubmit={onSubmit} submitLabel="Buat Lowongan" />
      </div>
    </div>
  )
}
