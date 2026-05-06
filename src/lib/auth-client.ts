export type AuthUser = {
  id: number
  name: string
  email: string
}

type AuthResponse = {
  message: string
  token: string
  token_type: string
  user: AuthUser
}

type ApiValidationErrors = Record<string, string[]>

export class AuthApiError extends Error {
  status: number
  validationErrors?: ApiValidationErrors

  constructor(
    message: string,
    status: number,
    validationErrors?: ApiValidationErrors
  ) {
    super(message)
    this.name = "AuthApiError"
    this.status = status
    this.validationErrors = validationErrors
  }
}

type LoginPayload = {
  email: string
  password: string
}

type RegisterPayload = {
  name: string
  email: string
  password: string
  password_confirmation: string
}

const AUTH_COOKIE_NAME = "newsctl_token"
const AUTH_COOKIE_MAX_AGE = 60 * 60 * 24 * 7

export function getApiBaseUrl() {
  const configuredBaseUrl =
    process.env.NEXT_PUBLIC_API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL

  if (configuredBaseUrl) {
    return configuredBaseUrl.replace(/\/+$/, "")
  }

  return "http://127.0.0.1:8000/api"
}

async function authRequest<TPayload>(
  endpoint: string,
  payload: TPayload
): Promise<AuthResponse> {
  const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  })

  const result = await response.json().catch(() => null)

  if (!response.ok) {
    throw new AuthApiError(
      result?.message ?? "Authentication request failed.",
      response.status,
      result?.errors
    )
  }

  return result as AuthResponse
}

export async function loginUser(payload: LoginPayload) {
  return authRequest("/login", payload)
}

export async function registerUser(payload: RegisterPayload) {
  return authRequest("/register", payload)
}

export function storeAuthToken(token: string) {
  const isHttps = window.location.protocol === "https:"
  const secure = isHttps ? "; Secure" : ""
  document.cookie = `${AUTH_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; Max-Age=${AUTH_COOKIE_MAX_AGE}; SameSite=Lax${secure}`
}

export function getAuthToken() {
  if (typeof document === "undefined") {
    return null
  }

  const encodedCookieName = `${AUTH_COOKIE_NAME}=`
  const cookies = document.cookie.split(";")

  for (const rawCookie of cookies) {
    const cookie = rawCookie.trim()
    if (cookie.startsWith(encodedCookieName)) {
      return decodeURIComponent(cookie.slice(encodedCookieName.length))
    }
  }

  return null
}

export function clearAuthToken() {
  document.cookie = `${AUTH_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`
}

type ApiFetchWithAuthOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit
}

export async function apiFetchWithAuth(
  endpoint: string,
  options: ApiFetchWithAuthOptions = {}
) {
  const token = getAuthToken()
  const headers = new Headers(options.headers)

  headers.set("Accept", "application/json")

  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  return fetch(`${getApiBaseUrl()}${endpoint}`, {
    ...options,
    headers,
  })
}
