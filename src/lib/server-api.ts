import { cookies } from "next/headers"
import { getApiBaseUrl } from "@/lib/auth-client"

const AUTH_COOKIE_NAME = "newsctl_token"

type ApiOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit
}

export async function getServerToken() {
  return (await cookies()).get(AUTH_COOKIE_NAME)?.value ?? null
}

export async function apiFetchServer(endpoint: string, options: ApiOptions = {}) {
  const token = await getServerToken()
  const headers = new Headers(options.headers)
  headers.set("Accept", "application/json")

  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  return fetch(`${getApiBaseUrl()}${endpoint}`, {
    ...options,
    headers,
    cache: "no-store",
  })
}

export async function readApiError(response: Response, fallback: string) {
  const data = await response.json().catch(() => null)
  return data?.message ?? fallback
}
