import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function useRequireAuth(requiredRole?: 'employer' | 'jobseeker') {
  const { isAuthenticated, user, _hasHydrated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!_hasHydrated) return

    if (!isAuthenticated) {
      router.replace('/login')
      return
    }
    if (requiredRole && user?.role !== requiredRole) {
      router.replace(user?.role === 'employer' ? '/employer' : '/jobseeker')
    }
  }, [_hasHydrated, isAuthenticated, user, requiredRole, router])

  return { user, isAuthenticated, isLoading: !_hasHydrated }
}
