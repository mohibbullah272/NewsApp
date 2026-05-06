"use client"

import { useActionState } from "react"
import {
  createPostAction,
  deletePostAction,
  updatePostAction,
  updateProfileAction,
} from "@/actions/dashboard.actions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

type User = {
  id: number
  name: string
  email: string
  profile_image_url?: string | null
  profile_image?: string | null
}

type Post = {
  id: number
  title: string
  content: string
  category: string
  tags: string
  author: string
  image_url?: string | null
  image?: string | null
}

type ActionResult = {
  ok: boolean
  message: string
}

const initialState: ActionResult = { ok: false, message: "" }

export function DashboardClient({
  user,
  posts,
  loadError,
}: {
  user: User
  posts: Post[]
  loadError?: string
}) {
  const [profileState, profileAction, profilePending] = useActionState(
    updateProfileAction,
    initialState
  )
  const [createState, createAction, createPending] = useActionState(
    createPostAction,
    initialState
  )
  const [updateState, updateAction, updatePending] = useActionState(
    updatePostAction,
    initialState
  )
  const [deleteState, deleteAction, deletePending] = useActionState(
    deletePostAction,
    initialState
  )

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-zinc-200 bg-gradient-to-r from-zinc-950 to-zinc-800 p-6 text-white">
        <p className="text-sm text-zinc-300">Welcome back</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">{user.name}</h1>
        <p className="mt-2 text-sm text-zinc-300">{user.email}</p>
        {user.profile_image_url ? (
          <p className="mt-2 text-xs text-zinc-400">Profile image uploaded</p>
        ) : null}
      </div>

      {loadError ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
          {loadError}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardHeader>
            <CardTitle>Update profile</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={profileAction} className="space-y-3">
              <input type="hidden" name="userId" value={user.id} />
              <Input name="name" defaultValue={user.name} placeholder="Full name" required />
              <Input name="email" defaultValue={user.email} type="email" placeholder="Email" required />
              <Input name="password" type="password" placeholder="New password (optional)" />
              <Input name="profileImage" type="file" accept="image/*" />
              <Button type="submit" disabled={profilePending}>
                {profilePending ? "Updating..." : "Save profile"}
              </Button>
              {profileState.message ? (
                <p className={`text-sm ${profileState.ok ? "text-emerald-600" : "text-red-600"}`}>
                  {profileState.message}
                </p>
              ) : null}
            </form>
          </CardContent>
        </Card>

        <Card className="transition-all duration-200 hover:shadow-lg">
          <CardHeader>
            <CardTitle>Publish new post</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createAction} className="space-y-3">
              <input type="hidden" name="userId" value={user.id} />
              <input type="hidden" name="author" value={user.name} />
              <Input name="title" placeholder="Post title" required />
              <Input name="content" placeholder="Post content" required />
              <Input name="category" placeholder="Category" required />
              <Input name="tags" placeholder="Tags (comma separated)" />
              <Input name="postImage" type="file" accept="image/*" />
              <Button type="submit" disabled={createPending}>
                {createPending ? "Publishing..." : "Publish post"}
              </Button>
              {createState.message ? (
                <p className={`text-sm ${createState.ok ? "text-emerald-600" : "text-red-600"}`}>
                  {createState.message}
                </p>
              ) : null}
            </form>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">Your posts</h2>
        {posts.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600">
            You do not have any posts yet. Publish your first post to get started.
          </div>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="transition-all duration-200 hover:shadow-lg">
              <CardContent className="pt-6">
                <form action={updateAction} className="space-y-3">
                  <input type="hidden" name="postId" value={post.id} />
                  <input type="hidden" name="userId" value={user.id} />
                  <input type="hidden" name="author" value={user.name} />
                  <Input name="title" defaultValue={post.title} required />
                  <Input name="content" defaultValue={post.content} required />
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input name="category" defaultValue={post.category} required />
                    <Input name="tags" defaultValue={post.tags} />
                  </div>
                  <Input name="postImage" type="file" accept="image/*" />
                  {post.image_url ? (
                    <p className="text-xs text-zinc-500">Current image available</p>
                  ) : null}
                  <div className="flex flex-wrap items-center gap-2">
                    <Button type="submit" disabled={updatePending}>
                      {updatePending ? "Saving..." : "Update post"}
                    </Button>
                    <Button formAction={deleteAction} type="submit" variant="outline" disabled={deletePending}>
                      {deletePending ? "Deleting..." : "Delete post"}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          ))
        )}

        {updateState.message ? (
          <p className={`text-sm ${updateState.ok ? "text-emerald-600" : "text-red-600"}`}>{updateState.message}</p>
        ) : null}
        {deleteState.message ? (
          <p className={`text-sm ${deleteState.ok ? "text-emerald-600" : "text-red-600"}`}>{deleteState.message}</p>
        ) : null}
      </section>
    </div>
  )
}
