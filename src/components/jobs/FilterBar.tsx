'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback, useTransition } from 'react'
import { useDebouncedCallback } from 'use-debounce'

const JOB_TYPES = [
  { value: '', label: 'Semua Tipe' },
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'remote', label: 'Remote' },
  { value: 'contract', label: 'Kontrak' },
  { value: 'internship', label: 'Magang' },
]

const CATEGORIES = [
  { value: '', label: 'Semua Kategori' },
  { value: 'Engineering', label: 'Engineering' },
  { value: 'Design', label: 'Design' },
  { value: 'Product', label: 'Product' },
  { value: 'Marketing', label: 'Marketing' },
  { value: 'Finance', label: 'Finance' },
]

export default function FilterBar() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const updateParam = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set(key, value)
    else params.delete(key)
    params.delete('page')
    startTransition(() => router.push(`${pathname}?${params.toString()}`))
  }, [searchParams, router, pathname])

  const handleSearch = useDebouncedCallback((value: string) => {
    updateParam('search', value)
  }, 400)

  return (
    <div className={`space-y-3 ${isPending ? 'opacity-60' : ''} transition-opacity`}>
      <input
        type="text"
        placeholder="Cari posisi, keahlian, atau perusahaan..."
        defaultValue={searchParams.get('search') ?? ''}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex flex-wrap gap-2">
        {JOB_TYPES.map((type) => (
          <button
            key={type.value}
            onClick={() => updateParam('type', type.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              searchParams.get('type') === type.value || (!searchParams.get('type') && !type.value)
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <select
          value={searchParams.get('category') ?? ''}
          onChange={(e) => updateParam('category', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Lokasi..."
          defaultValue={searchParams.get('location') ?? ''}
          onChange={(e) => handleSearch(e.target.value)}
          onBlur={(e) => updateParam('location', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  )
}
