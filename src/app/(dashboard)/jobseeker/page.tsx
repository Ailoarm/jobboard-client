'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRequireAuth } from '@/hooks/useAuth'
import StatusBadge from '@/components/ui/StatusBadge'
import api from '@/lib/axios'
import { Application, PaginatedResponse } from '@/types'

export default function JobseekerDashboard() {
  const { user, isLoading } = useRequireAuth('jobseeker')
  const [applications, setApplications] = useState<PaginatedResponse<Application> | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/my-applications')
      .then((res) => setApplications(res.data))
      .finally(() => setLoading(false))
  }, [])

  if (isLoading) return null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">Selamat datang, {user?.name}</p>
        </div>
        <Link
          href="/"
          className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Cari Lowongan
        </Link>
      </div>

      {/* Stats */}
      {applications && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Lamaran', value: applications.total, color: 'text-blue-600' },
            { label: 'Menunggu', value: applications.data.filter(a => a.status === 'pending').length, color: 'text-gray-600' },
            { label: 'Ditinjau', value: applications.data.filter(a => a.status === 'reviewed').length, color: 'text-yellow-600' },
            { label: 'Diterima', value: applications.data.filter(a => a.status === 'accepted').length, color: 'text-green-600' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white border border-gray-200 rounded-xl p-4">
              <p className="text-xs text-gray-400 uppercase tracking-wide">{label}</p>
              <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Applications list */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Riwayat Lamaran</h2>
        </div>

        {loading ? (
          <div className="p-6 space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse flex items-center gap-4">
                <div className="flex-1 h-5 bg-gray-100 rounded" />
                <div className="w-20 h-5 bg-gray-100 rounded" />
              </div>
            ))}
          </div>
        ) : applications?.data.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-3xl mb-2">📋</p>
            <p className="text-gray-500">Belum ada lamaran</p>
            <Link href="/" className="text-blue-600 text-sm hover:underline mt-1 inline-block">
              Mulai cari lowongan
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {applications?.data.map((app) => (
              <div key={app.id} className="px-6 py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-medium text-gray-800 truncate">
                    {app.job_listing?.title}
                  </p>
                  <p className="text-sm text-gray-400 truncate">
                    {app.job_listing?.company?.name} · {app.job_listing?.location}
                  </p>
                  <p className="text-xs text-gray-300 mt-0.5">
                    Dikirim {new Date(app.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <StatusBadge status={app.status} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Profile card */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800">Profil Saya</h2>
          <Link href="/jobseeker/profile" className="text-sm text-blue-600 hover:underline">
            Edit
          </Link>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex gap-3">
            <span className="text-gray-400 w-20">Nama</span>
            <span className="text-gray-800 font-medium">{user?.name}</span>
          </div>
          <div className="flex gap-3">
            <span className="text-gray-400 w-20">Email</span>
            <span className="text-gray-800">{user?.email}</span>
          </div>
          {user?.profile?.location && (
            <div className="flex gap-3">
              <span className="text-gray-400 w-20">Lokasi</span>
              <span className="text-gray-800">{user.profile.location}</span>
            </div>
          )}
          {user?.profile?.skills && user.profile.skills.length > 0 && (
            <div className="flex gap-3">
              <span className="text-gray-400 w-20 shrink-0">Skills</span>
              <div className="flex flex-wrap gap-1.5">
                {user.profile.skills.map((skill) => (
                  <span key={skill} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
