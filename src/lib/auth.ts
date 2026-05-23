const TOKEN_KEY = "gallery_auth_token"

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearAuthToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

export function isAuthenticated(): boolean {
  return Boolean(getAuthToken())
}

export function loginDemo(): string {
  const token = `demo_${crypto.randomUUID()}`
  setAuthToken(token)
  return token
}
