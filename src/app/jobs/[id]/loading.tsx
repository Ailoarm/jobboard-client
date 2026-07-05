export default function JobDetailLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-14 bg-white border-b border-gray-200" />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 animate-pulse">
          <div className="flex justify-between gap-4 mb-6">
            <div className="flex-1 space-y-2">
              <div className="h-7 bg-gray-200 rounded w-2/3" />
              <div className="h-5 bg-gray-100 rounded w-1/3" />
            </div>
            <div className="w-32 h-10 bg-gray-100 rounded-lg" />
          </div>
          <div className="grid grid-cols-4 gap-4 py-5 border-y border-gray-100 mb-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="space-y-1">
                <div className="h-3 bg-gray-100 rounded w-12" />
                <div className="h-4 bg-gray-200 rounded w-20" />
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-4 bg-gray-200 rounded w-4/6" />
            <div className="h-4 bg-gray-100 rounded w-full mt-4" />
            <div className="h-4 bg-gray-100 rounded w-3/4" />
          </div>
        </div>
      </div>
    </div>
  )
}
