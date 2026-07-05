'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { useRequireAuth } from '@/hooks/useAuth'
import api from '@/lib/axios'
import { JobListing, PaginatedResponse } from '@/types'

const STATUS_LABEL: Record<string, string> = {
  draft: 'Draft', published: 'Published', closed: 'Ditutup',
}
const STATUS_COLOR: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-600',
  published: 'bg-green-100 text-green-700',
  closed: 'bg-red-100 text-red-600',
}

export default function EmployerDashboard() {
  const { user, isLoading } = useRequireAuth('employer')
  const [jobs, setJobs] = useState<PaginatedResponse<JobListing> | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchJobs = () => {
    api.get('/employer/jobs')
      .then((res) => setJobs(res.data))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchJobs() }, [])

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus lowongan ini?')) return
    try {
      await api.delete(`/jobs/${id}`)
      toast.success('Lowongan dihapus')
      fetchJobs()
    } catch {
      toast.error('Gagal menghapus lowongan')
    }
  }

  if (isLoading) return null

  const totalApplicants = jobs?.data.reduce((sum, j) => sum + (j.applications_count ?? 0), 0) ?? 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Employer</h1>
          <p className="text-gray-500 text-sm mt-0.5">{user?.company?.name ?? user?.name}</p>
        </div>
        <Link
          href="/employer/jobs/create"
          className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          + Buat Lowongan
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Lowongan', value: jobs?.total ?? 0, color: 'text-blue-600' },
          { label: 'Published', value: jobs?.data.filter(j => j.status === 'published').length ?? 0, color: 'text-green-600' },
          { label: 'Draft', value: jobs?.data.filter(j => j.status === 'draft').length ?? 0, color: 'text-gray-600' },
          { label: 'Total Pelamar', value: totalApplicants, color: 'text-purple-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs text-gray-400 uppercase tracking-wide">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Jobs table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Lowongan Saya</h2>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse flex gap-4">
                <div className="flex-1 h-5 bg-gray-100 rounded" />
                <div className="w-16 h-5 bg-gray-100 rounded" />
                <div className="w-20 h-5 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ) : jobs?.data.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-3xl mb-2">📋</p>
            <p className="text-gray-500">Belum ada lowongan</p>
            <Link href="/employer/jobs/create" className="text-blue-600 text-sm hover:underline mt-1 inline-block">
              Buat lowongan pertama
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {jobs?.data.map((job) => (
              <div key={job.id} className="px-6 py-4 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate">{job.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {job.location} · {job.applications_count} pelamar
                  </p>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLOR[job.status]}`}>
                  {STATUS_LABEL[job.status]}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/employer/jobs/${job.id}/applicants`}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Pelamar
                  </Link>
                  <Link
                    href={`/employer/jobs/${job.id}/edit`}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(job.id)}
                    className="text-xs text-red-400 hover:text-red-600"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
