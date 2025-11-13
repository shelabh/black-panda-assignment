import Link from "next/link"
import { ThemeToggle } from "@/components/ThemeToggle"

export function Navbar() {
  return (
    <header className="w-full border-b border-zinc-200 dark:border-zinc-800 ">
      <nav className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          Tiny AI LMS
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/courses" className="hover:underline">
            Courses
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}



