'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { useRequireAuth } from '@/hooks/useAuth'
import JobForm, { JobFormData } from '@/components/forms/JobForm'
import api from '@/lib/axios'
import { JobListing } from '@/types'

export default function EditJobPage() {
  const { isLoading } = useRequireAuth('employer')
  const params = useParams()
  const router = useRouter()
  const jobId = params.id as string
  const [job, setJob] = useState<JobListing | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/employer/jobs/${jobId}`)
      .then((res) => setJob(res.data))
      .catch(() => toast.error('Lowongan tidak ditemukan'))
      .finally(() => setLoading(false))
  }, [jobId])

  if (isLoading) return null

  const onSubmit = async (data: JobFormData) => {
    try {
      await api.put(`/jobs/${jobId}`, data)
      toast.success('Lowongan berhasil diperbarui!')
      router.push('/employer')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal memperbarui lowongan')
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-48" />
          <div className="h-96 bg-gray-100 rounded-xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link href="/employer" className="text-sm text-blue-600 hover:underline">&larr; Kembali ke dashboard</Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-3">Edit Lowongan</h1>
        {job && <p className="text-gray-500 text-sm mt-0.5">{job.title}</p>}
      </div>
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        {job && <JobForm defaultValues={job} onSubmit={onSubmit} submitLabel="Simpan Perubahan" />}
      </div>
    </div>
  )
}
