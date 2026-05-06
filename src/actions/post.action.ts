import { apiFetchWithAuth } from "@/lib/auth-client"

export async function getPosts() {
  try {
    const response = await apiFetchWithAuth("/posts", {
      method: "GET",
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
      throw new Error(data?.message ?? "Failed to fetch posts.")
    }

    return data
  } catch (error) {
    console.error("Error fetching posts:", error)
    throw error
  }
}

    