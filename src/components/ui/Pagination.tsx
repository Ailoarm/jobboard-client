'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'

export default function Pagination({ currentPage, lastPage }: { currentPage: number; lastPage: number }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const goTo = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', String(page))
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => goTo(currentPage - 1)}
        disabled={currentPage <= 1}
        className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-50"
      >
        &larr; Prev
      </button>
      <span className="text-sm text-gray-600">
        Halaman {currentPage} dari {lastPage}
      </span>
      <button
        onClick={() => goTo(currentPage + 1)}
        disabled={currentPage >= lastPage}
        className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg disabled:opacity-40 hover:bg-gray-50"
      >
        Next &rarr;
      </button>
    </div>
  )
}
