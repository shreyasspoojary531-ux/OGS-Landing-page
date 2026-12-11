export type ProjectMilestone = {
  label?: string | null
  date?: string | null
  done?: boolean | null
}

export type ProjectProgress = {
  completed: number
  total: number
  percent: number
}

export function computeProjectProgress(
  milestones?: ReadonlyArray<ProjectMilestone> | null,
): ProjectProgress {
  if (!milestones || milestones.length === 0) {
    return { completed: 0, total: 0, percent: 0 }
  }

  const total = milestones.length
  const completed = milestones.filter((m) => Boolean(m?.done)).length
  const percent = Math.round((completed / total) * 100)

  return { completed, total, percent }
}
