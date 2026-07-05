import Link from 'next/link'

export default function JobNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Lowongan Tidak Ditemukan</h1>
        <p className="text-gray-500 text-sm mb-6">
          Lowongan ini mungkin sudah ditutup atau tidak tersedia.
        </p>
        <Link
          href="/"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Lihat Lowongan Lain
        </Link>
      </div>
    </div>
  )
}
