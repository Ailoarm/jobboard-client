const STATUS_CONFIG = {
  pending:  { label: 'Menunggu',  className: 'bg-gray-100 text-gray-600' },
  reviewed: { label: 'Ditinjau',  className: 'bg-yellow-100 text-yellow-700' },
  accepted: { label: 'Diterima',  className: 'bg-green-100 text-green-700' },
  rejected: { label: 'Ditolak',   className: 'bg-red-100 text-red-600' },
}

export default function StatusBadge({ status }: { status: string }) {
  const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] ?? { label: status, className: 'bg-gray-100 text-gray-600' }

  return (
    <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${config.className}`}>
      {config.label}
    </span>
  )
}
