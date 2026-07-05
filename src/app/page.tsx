import { Suspense } from 'react'
import Navbar from '@/components/ui/Navbar'
import FilterBar from '@/components/jobs/FilterBar'
import JobList from '@/components/jobs/JobList'
import { JobListSkeleton } from '@/components/jobs/JobCardSkeleton'

interface HomePageProps {
  searchParams: Promise<Record<string, string>>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Temukan Pekerjaan <span className="text-blue-600">Impianmu</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Ribuan lowongan dari perusahaan terpercaya menunggumu
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filter sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl p-4 sticky top-20">
              <h2 className="font-semibold text-gray-800 mb-4">Filter</h2>
              <Suspense>
                <FilterBar />
              </Suspense>
            </div>
          </aside>

          {/* Job list */}
          <main className="lg:col-span-3">
            <Suspense fallback={<JobListSkeleton />}>
              <JobList searchParams={params} />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  )
}
