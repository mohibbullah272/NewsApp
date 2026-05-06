import { redirect } from "next/navigation"
import { DashboardClient } from "@/components/dashboard/dashboard-client"
import { apiFetchServer, getServerToken, readApiError } from "@/lib/server-api"
import { getApiBaseUrl } from "@/lib/auth-client"

type User = {
  id: number
  name: string
  email: string
  profile_image?: string | null
  profile_image_url?: string | null
}

type Post = {
  id: number
  title: string
  content: string
  category: string
  tags: string
  author: string
  image?: string | null
  image_url?: string | null
}

function storageUrl(path: string | null | undefined) {
  if (!path) return null
  if (path.startsWith("http://") || path.startsWith("https://")) return path
  const base = getApiBaseUrl().replace(/\/api$/, "")
  return `${base}/storage/${path}`
}

async function getDashboardData() {
  const userResponse = await apiFetchServer("/user", { method: "GET" })
  if (!userResponse.ok) {
    throw new Error(await readApiError(userResponse, "Unable to load user profile."))
  }

  const userData = (await userResponse.json()) as User
  const user: User = {
    ...userData,
    profile_image_url: storageUrl(userData.profile_image) ?? userData.profile_image_url ?? null,
  }
  let posts: Post[] = []
  let loadError = ""

  const postsResponse = await apiFetchServer(`/posts/${user.id}`, { method: "GET" })
  if (postsResponse.ok) {
    const data = await postsResponse.json().catch(() => [])
    posts = Array.isArray(data)
      ? (data as Post[]).map((post) => ({
          ...post,
          image_url: storageUrl(post.image) ?? post.image_url ?? null,
        }))
      : []
  } else {
    loadError = await readApiError(
      postsResponse,
      "We could not load your posts right now."
    )
  }

  return { user, posts, loadError }
}

export default async function DashboardPage() {
  const token = await getServerToken()
  if (!token) {
    redirect("/login")
  }

  try {
    const { user, posts, loadError } = await getDashboardData()
    return <DashboardClient user={user} posts={posts} loadError={loadError} />
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong while loading dashboard."

    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
          {message}
        </div>
      </div>
    )
  }
}
