const STORAGE_KEY = "shieldcheck-auth-pending"

export type AuthPendingAction = "login" | "signup"

export type AuthPendingData = {
  action: AuthPendingAction
  email: string
  password: string
}

export function saveAuthPending(data: AuthPendingData): void {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function readAuthPending(): AuthPendingData | null {
  const raw = sessionStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthPendingData
  } catch {
    return null
  }
}

export function clearAuthPending(): void {
  sessionStorage.removeItem(STORAGE_KEY)
}
