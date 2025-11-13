export type Course = {
  slug: string
  title: string
  description: string
}

export const courses: Course[] = [
  {
    slug: "robotics",
    title: "Robotics",
    description: "Core concepts in modern robotics: perception, planning, and control.",
  },
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    description: "AI foundations: search, knowledge, reasoning, and intelligent agents.",
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    description: "ML basics: supervised/unsupervised learning, evaluation, and generalization.",
  },
]


