import { getJobs } from '@/lib/jobs'
import JobCard from './JobCard'
import Pagination from '@/components/ui/Pagination'

interface JobListProps {
  searchParams: Record<string, string>
}

export default async function JobList({ searchParams }: JobListProps) {
  const data = await getJobs(searchParams)

  if (data.data.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-gray-500 font-medium">Tidak ada lowongan ditemukan</p>
        <p className="text-gray-400 text-sm mt-1">Coba ubah filter pencarian</p>
      </div>
    )
  }

  return (
    <div>
      <p className="text-sm text-gray-500 mb-4">{data.total} lowongan ditemukan</p>
      <div className="space-y-3">
        {data.data.map((job) => <JobCard key={job.id} job={job} />)}
      </div>
      {data.last_page > 1 && (
        <div className="mt-6">
          <Pagination currentPage={data.current_page} lastPage={data.last_page} />
        </div>
      )}
    </div>
  )
}
