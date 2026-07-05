import { JobListing, PaginatedResponse } from '@/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

export async function getJobs(params: Record<string, string> = {}): Promise<PaginatedResponse<JobListing>> {
  const query = new URLSearchParams(params).toString()
  const res = await fetch(`${API_URL}/jobs${query ? `?${query}` : ''}`, {
    next: { revalidate: 60 },
  })
  if (!res.ok) throw new Error('Failed to fetch jobs')
  return res.json()
}

export async function getJob(id: string): Promise<JobListing> {
  const res = await fetch(`${API_URL}/jobs/${id}`, {
    next: { revalidate: 60 },
  })
  if (!res.ok) throw new Error('Job not found')
  return res.json()
}
