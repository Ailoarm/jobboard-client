'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { JobListing } from '@/types'

const schema = z.object({
  title: z.string().min(3, 'Minimal 3 karakter'),
  description: z.string().min(20, 'Minimal 20 karakter'),
  location: z.string().min(2, 'Lokasi wajib diisi'),
  type: z.enum(['full-time', 'part-time', 'contract', 'internship', 'remote']),
  category: z.string().min(1, 'Kategori wajib diisi'),
  salary_min: z.number().min(0).optional(),
  salary_max: z.number().min(0).optional(),
  status: z.enum(['draft', 'published']),
  deadline: z.string().optional(),
})

export type JobFormData = z.infer<typeof schema>

const JOB_TYPES = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Kontrak' },
  { value: 'internship', label: 'Magang' },
  { value: 'remote', label: 'Remote' },
]

const CATEGORIES = ['Engineering', 'Design', 'Product', 'Marketing', 'Finance', 'HR', 'Sales', 'Other']

interface JobFormProps {
  defaultValues?: Partial<JobListing>
  onSubmit: (data: JobFormData) => Promise<void>
  submitLabel?: string
}

export default function JobForm({ defaultValues, onSubmit, submitLabel = 'Simpan' }: JobFormProps) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<JobFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: defaultValues?.title ?? '',
      description: defaultValues?.description ?? '',
      location: defaultValues?.location ?? '',
      type: defaultValues?.type ?? 'full-time',
      category: defaultValues?.category ?? '',
      salary_min: defaultValues?.salary_min ?? undefined,
      salary_max: defaultValues?.salary_max ?? undefined,
      status: (defaultValues?.status as 'draft' | 'published') ?? 'draft',
      deadline: defaultValues?.deadline?.slice(0, 10) ?? '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Judul Posisi <span className="text-red-500">*</span></label>
        <input
          {...register('title')}
          type="text"
          placeholder="Backend Developer (Laravel)"
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi <span className="text-red-500">*</span></label>
        <textarea
          {...register('description')}
          rows={6}
          placeholder="Deskripsikan tanggung jawab, kualifikasi, dan benefit..."
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi <span className="text-red-500">*</span></label>
          <input
            {...register('location')}
            type="text"
            placeholder="Jakarta"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipe <span className="text-red-500">*</span></label>
          <select
            {...register('type')}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {JOB_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kategori <span className="text-red-500">*</span></label>
          <select
            {...register('category')}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Pilih kategori</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            {...register('status')}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gaji Minimum (Rp)</label>
          <input
            {...register('salary_min', { valueAsNumber: true })}
            type="number"
            placeholder="5000000"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gaji Maksimum (Rp)</label>
          <input
            {...register('salary_max', { valueAsNumber: true })}
            type="number"
            placeholder="10000000"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
        <input
          {...register('deadline')}
          type="date"
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg text-sm transition-colors"
      >
        {isSubmitting ? 'Menyimpan...' : submitLabel}
      </button>
    </form>
  )
}
