import Link from "next/link"
import { courses } from "@/data/courses"

export default function CoursesPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold mb-6">Courses</h1>
      <ul className="space-y-4">
        {courses.map((course) => (
          <li key={course.slug} className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-4">
            <h2 className="text-xl font-medium">{course.title}</h2>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">{course.description}</p>
            <div className="mt-3">
              <Link
                className="inline-flex items-center rounded-md bg-black text-white px-4 py-2 text-sm hover:opacity-90 dark:bg-white dark:text-black"
                href={`/courses/${course.slug}`}
              >
                View
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}



