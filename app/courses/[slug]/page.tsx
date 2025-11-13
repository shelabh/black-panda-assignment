import { notFound } from "next/navigation"
import { courses } from "@/data/courses"
import { courseContentBySlug } from "@/data/courseContent"
import { CourseClient } from "@/components/CourseClient"

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function CoursePage(props: PageProps) {
  const { slug } = await props.params
  const course = courses.find((c) => c.slug === slug)
  if (!course) return notFound()

  const content = courseContentBySlug[slug]

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">{course.title}</h1>
      <CourseClient slug={slug} description={course.description} content={content} />
    </main>
  )
}


