import Link from "next/link"
import { cookies } from "next/headers"
import { Button } from "@/components/ui/button"
import { logoutAction } from "@/actions/dashboard.actions"


const AUTH_COOKIE_NAME = "newsctl_token"

export async function SiteHeader() {
  const token = (await cookies()).get(AUTH_COOKIE_NAME)?.value
  const isLoggedIn = Boolean(token)

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-black tracking-tight">
          News<span className="text-amber-500">CTL</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link href="/">
            <Button variant="ghost">Home</Button>
          </Link>

          {isLoggedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline">Dashboard</Button>
              </Link>
              <form action={logoutAction}>
                <Button type="submit">Logout</Button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/register">
                <Button>Register</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
