import { type LucideIcon } from "lucide-react"

export type JobList = {
  jobs: Job[]
}

export type JobDisplayOption = {
  name: string
  icon: LucideIcon
  displayComponent: (props: JobList) => React.JSX.Element
}

export type Job = {
  id: string,
  status: "PENDING" | "SUCCEED" | "FAILED"
}
