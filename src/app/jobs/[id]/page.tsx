import type { Metadata } from 'next'
import { getJob } from '@/lib/jobs'
import Navbar from '@/components/ui/Navbar'
import ApplyButton from '@/components/jobs/ApplyButton'
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  try {
    const { id } = await params
    const job = await getJob(id)
    return {
      title: `${job.title} — ${job.company?.name} | JobBoard`,
      description: job.description.slice(0, 155),
    }
  } catch {
    return { title: 'Lowongan | JobBoard' }
  }
}

const TYPE_LABELS: Record<string, string> = {
  'full-time': 'Full Time', 'part-time': 'Part Time',
  'contract': 'Kontrak', 'internship': 'Magang', 'remote': 'Remote',
}

function formatSalary(min: number | null, max: number | null) {
  if (!min && !max) return 'Tidak disebutkan'
  const fmt = (n: number) => `Rp ${(n / 1_000_000).toFixed(0)} juta`
  if (min && max) return `${fmt(min)} - ${fmt(max)}`
  if (min) return `Mulai ${fmt(min)}`
  return `Hingga ${fmt(max!)}`
}

interface JobDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params

  let job
  try {
    job = await getJob(id)
  } catch {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
              <p className="text-blue-600 font-medium mt-1">{job.company?.name}</p>
              {job.company?.location && (
                <p className="text-gray-400 text-sm">{job.company.location}</p>
              )}
            </div>
            <ApplyButton jobId={job.id} />
          </div>

          {/* Meta */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-5 border-y border-gray-100 mb-6">
            {[
              { label: 'Tipe', value: TYPE_LABELS[job.type] || job.type },
              { label: 'Lokasi', value: job.location },
              { label: 'Kategori', value: job.category },
              { label: 'Gaji', value: formatSalary(job.salary_min, job.salary_max) },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs text-gray-400 uppercase tracking-wide">{label}</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="font-semibold text-gray-800 mb-3">Deskripsi Pekerjaan</h2>
            <div className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
              {job.description}
            </div>
          </div>

          {/* Deadline */}
          {job.deadline && (
            <p className="text-sm text-gray-400 mt-6 pt-5 border-t border-gray-100">
              Deadline lamar:{' '}
              <span className="font-medium text-gray-600">
                {new Date(job.deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
