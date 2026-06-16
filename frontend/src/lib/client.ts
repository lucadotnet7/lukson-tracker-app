import { ApiError } from "../shared/types/api.types"
import { useAuthStore } from "../features/auth/store/authStore"

const API_URL = import.meta.env.VITE_API_URL

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const { headers: extraHeaders, ...fetchOptions } = options
  const token = useAuthStore.getState().token

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(extraHeaders ?? {}),
  }

  const response = await fetch(`${API_URL}${path}`, { ...fetchOptions, headers })

  if (!response.ok) {
    const body = await response.text()
    let message = response.statusText
    try {
      const json = JSON.parse(body)
      message = json.mensaje ?? json.message ?? message
    } catch {
      // non-JSON body — use statusText
    }
    throw new ApiError(message, response.status)
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}
