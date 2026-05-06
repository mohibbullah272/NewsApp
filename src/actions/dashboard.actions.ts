"use server"

import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { apiFetchServer, readApiError } from "@/lib/server-api"

const AUTH_COOKIE_NAME = "newsctl_token"

function getText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim()
}

function getFile(formData: FormData, key: string) {
  const file = formData.get(key)
  if (!file || !(file instanceof File) || file.size === 0) {
    return null
  }
  return file
}

export async function logoutAction() {
  try {
    await apiFetchServer("/logout", { method: "POST" })
  } catch {
    // Cookie will still be removed locally.
  }

  ;(await cookies()).set(AUTH_COOKIE_NAME, "", { maxAge: 0, path: "/" })
  redirect("/login")
}

export async function updateProfileAction(_: unknown, formData: FormData) {
  const userId = getText(formData, "userId")
  const name = getText(formData, "name")
  const email = getText(formData, "email")
  const password = getText(formData, "password")

  if (!userId || !name || !email) {
    return { ok: false, message: "Name and email are required." }
  }

  const payload = {
    name, email, password
  }

  const upload = new FormData()
  upload.append("_method", "PUT")
  upload.append("name", payload.name)
  upload.append("email", payload.email)
  if (payload.password) {
    upload.append("password", payload.password)
  }
  const profileImage = getFile(formData, "profileImage")
  if (profileImage) {
    upload.append("profile_image", profileImage)
  }

  const response = await apiFetchServer(`/users/${userId}`, {
    method: "POST",
    body: upload,
  })

  if (!response.ok) {
    return {
      ok: false,
      message: await readApiError(response, "Could not update profile."),
    }
  }

  revalidatePath("/dashboard")
  return { ok: true, message: "Profile updated successfully." }
}

export async function createPostAction(_: unknown, formData: FormData) {
  const userId = getText(formData, "userId")
  const title = getText(formData, "title")
  const content = getText(formData, "content")
  const category = getText(formData, "category")
  const tags = getText(formData, "tags")

  if (!userId || !title || !content || !category) {
    return { ok: false, message: "Title, content, and category are required." }
  }

  const payload = new FormData()
  payload.append("title", title)
  payload.append("content", content)
  payload.append("category", category)
  payload.append("tags", tags)
  payload.append("author", getText(formData, "author") || "NewsCTL Author")
  payload.append("status", "published")
  payload.append("published_at", new Date().toISOString())
  payload.append("user_id", userId)
  const postImage = getFile(formData, "postImage")
  if (postImage) {
    payload.append("image", postImage)
  }

  const response = await apiFetchServer("/posts", {
    method: "POST",
    body: payload,
  })

  if (!response.ok) {
    return {
      ok: false,
      message: await readApiError(response, "Could not publish post."),
    }
  }

  revalidatePath("/dashboard")
  return { ok: true, message: "Post published successfully." }
}

export async function updatePostAction(_: unknown, formData: FormData) {
  const postId = getText(formData, "postId")
  const userId = getText(formData, "userId")
  const title = getText(formData, "title")
  const content = getText(formData, "content")
  const category = getText(formData, "category")
  const tags = getText(formData, "tags")

  if (!postId || !userId || !title || !content || !category) {
    return { ok: false, message: "Missing required fields." }
  }

  const payload = new FormData()
  payload.append("_method", "PUT")
  payload.append("title", title)
  payload.append("content", content)
  payload.append("category", category)
  payload.append("tags", tags)
  payload.append("author", getText(formData, "author") || "NewsCTL Author")
  payload.append("status", "published")
  payload.append("published_at", new Date().toISOString())
  payload.append("user_id", userId)
  const postImage = getFile(formData, "postImage")
  if (postImage) {
    payload.append("image", postImage)
  }

  const response = await apiFetchServer(`/posts/${postId}`, {
    method: "POST",
    body: payload,
  })

  if (!response.ok) {
    return {
      ok: false,
      message: await readApiError(response, "Could not update post."),
    }
  }

  revalidatePath("/dashboard")
  return { ok: true, message: "Post updated successfully." }
}

export async function deletePostAction(_: unknown, formData: FormData) {
  const postId = getText(formData, "postId")

  if (!postId) {
    return { ok: false, message: "Invalid post id." }
  }

  const response = await apiFetchServer(`/posts/${postId}`, { method: "DELETE" })

  if (!response.ok) {
    return {
      ok: false,
      message: await readApiError(response, "Could not delete post."),
    }
  }

  revalidatePath("/dashboard")
  return { ok: true, message: "Post deleted successfully." }
}
