'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { useRequireAuth } from '@/hooks/useAuth'
import StatusBadge from '@/components/ui/StatusBadge'
import api from '@/lib/axios'
import { Application, PaginatedResponse } from '@/types'

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Menunggu' },
  { value: 'reviewed', label: 'Ditinjau' },
  { value: 'accepted', label: 'Terima' },
  { value: 'rejected', label: 'Tolak' },
]

export default function ApplicantsPage() {
  const { isLoading } = useRequireAuth('employer')
  const params = useParams()
  const jobId = params.id as string
  const [applications, setApplications] = useState<PaginatedResponse<Application> | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<number | null>(null)

  useEffect(() => {
    api.get(`/jobs/${jobId}/applicants`)
      .then((res) => setApplications(res.data))
      .finally(() => setLoading(false))
  }, [jobId])

  if (isLoading) return null

  const updateStatus = async (appId: number, status: string) => {
    setUpdating(appId)
    try {
      await api.patch(`/applications/${appId}/status`, { status })
      setApplications((prev) => prev ? {
        ...prev,
        data: prev.data.map((a) => a.id === appId ? { ...a, status: status as Application['status'] } : a),
      } : prev)
      toast.success('Status diperbarui')
    } catch {
      toast.error('Gagal memperbarui status')
    } finally {
      setUpdating(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/employer" className="text-sm text-blue-600 hover:underline">&larr; Kembali ke dashboard</Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-3">Daftar Pelamar</h1>
        {applications && (
          <p className="text-gray-500 text-sm mt-0.5">{applications.total} pelamar</p>
        )}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse flex gap-4 items-center">
                <div className="w-10 h-10 bg-gray-100 rounded-full" />
                <div className="flex-1 h-5 bg-gray-100 rounded" />
                <div className="w-24 h-8 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ) : applications?.data.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-3xl mb-2">📭</p>
            <p className="text-gray-500">Belum ada pelamar</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {applications?.data.map((app) => (
              <div key={app.id} className="px-6 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm shrink-0">
                      {app.user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{app.user?.name}</p>
                      <p className="text-sm text-gray-400">{app.user?.email}</p>
                      {app.user?.profile?.location && (
                        <p className="text-xs text-gray-300">{app.user.profile.location}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge status={app.status} />
                    <a
                      href={`${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}/storage/${app.cv_path}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 hover:underline"
                    >
                      Download CV
                    </a>
                  </div>
                </div>

                {app.user?.profile?.skills && app.user.profile.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 ml-13">
                    {app.user.profile.skills.map((skill) => (
                      <span key={skill} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">{skill}</span>
                    ))}
                  </div>
                )}

                {app.cover_letter && (
                  <div className="mt-3 ml-13 p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Cover Letter</p>
                    <p className="text-sm text-gray-600 line-clamp-3">{app.cover_letter}</p>
                  </div>
                )}

                <div className="flex gap-2 mt-4 ml-13">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => updateStatus(app.id, opt.value)}
                      disabled={app.status === opt.value || updating === app.id}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-40 ${
                        app.status === opt.value
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-gray-300 text-gray-600 hover:border-gray-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
