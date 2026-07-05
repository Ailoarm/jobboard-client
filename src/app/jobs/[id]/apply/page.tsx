'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import api from '@/lib/axios'
import { useRequireAuth } from '@/hooks/useAuth'

const schema = z.object({
  cv: z
    .any()
    .refine((files) => files?.[0], 'CV wajib diupload')
    .refine((files) => files?.[0]?.type === 'application/pdf', 'CV harus berformat PDF')
    .refine((files) => files?.[0]?.size <= 2 * 1024 * 1024, 'Ukuran CV maksimal 2MB'),
  cover_letter: z.string().max(2000).optional(),
})

type FormData = z.infer<typeof schema>

export default function ApplyPage() {
  const params = useParams()
  const jobId = params.id as string
  const router = useRouter()
  const { user, isLoading } = useRequireAuth('jobseeker')

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const cvFile = watch('cv')

  if (isLoading) return null

  const onSubmit = async (data: FormData) => {
    const formData = new FormData()
    formData.append('cv', data.cv[0])
    if (data.cover_letter) formData.append('cover_letter', data.cover_letter)

    try {
      await api.post(`/jobs/${jobId}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      toast.success('Lamaran berhasil dikirim!')
      router.push('/jobseeker')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal mengirim lamaran')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white border border-gray-200 rounded-xl p-8">
        <div className="mb-6">
          <Link href={`/jobs/${jobId}`} className="text-sm text-blue-600 hover:underline">&larr; Kembali ke detail job</Link>
          <h1 className="text-xl font-bold text-gray-900 mt-3">Kirim Lamaran</h1>
          <p className="text-gray-500 text-sm mt-1">Melamar sebagai <strong>{user?.name}</strong></p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* CV Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              CV / Resume <span className="text-red-500">*</span>
            </label>
            <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              cvFile?.[0] ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400 bg-gray-50'
            }`}>
              <input {...register('cv')} type="file" accept=".pdf" className="sr-only" />
              {cvFile?.[0] ? (
                <div className="text-center">
                  <p className="text-blue-600 font-medium text-sm">📄 {cvFile[0].name}</p>
                  <p className="text-xs text-gray-400 mt-1">{(cvFile[0].size / 1024).toFixed(0)} KB</p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-gray-400 text-sm">Klik untuk upload PDF</p>
                  <p className="text-xs text-gray-400 mt-1">Maksimal 2MB</p>
                </div>
              )}
            </label>
            {errors.cv && <p className="text-red-500 text-xs mt-1">{errors.cv.message as string}</p>}
          </div>

          {/* Cover Letter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cover Letter <span className="text-gray-400 font-normal">(opsional)</span>
            </label>
            <textarea
              {...register('cover_letter')}
              rows={5}
              placeholder="Ceritakan mengapa kamu cocok untuk posisi ini..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            {errors.cover_letter && <p className="text-red-500 text-xs mt-1">{errors.cover_letter.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg text-sm transition-colors"
          >
            {isSubmitting ? 'Mengirim...' : 'Kirim Lamaran'}
          </button>
        </form>
      </div>
    </div>
  )
}
