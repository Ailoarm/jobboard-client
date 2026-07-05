export type Role = 'employer' | 'jobseeker'

export interface User {
  id: number
  name: string
  email: string
  role: Role
  email_verified_at: string | null
  created_at: string
  updated_at: string
  profile?: Profile | null
  company?: Company | null
}

export interface Profile {
  id: number
  user_id: number
  bio: string | null
  avatar: string | null
  phone: string | null
  location: string | null
  skills: string[] | null
  resume: string | null
}

export interface Company {
  id: number
  user_id: number
  name: string
  logo: string | null
  website: string | null
  description: string | null
  location: string | null
}

export interface JobListing {
  id: number
  company_id: number
  title: string
  description: string
  location: string
  type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'remote'
  category: string
  salary_min: number | null
  salary_max: number | null
  status: 'draft' | 'published' | 'closed'
  deadline: string | null
  created_at: string
  company?: Company
  applications_count?: number
}

export interface Application {
  id: number
  job_listing_id: number
  user_id: number
  cv_path: string
  cover_letter: string | null
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected'
  created_at: string
  job_listing?: JobListing
  user?: User
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export interface AuthResponse {
  user: User
  token: string
  token_type: string
}
