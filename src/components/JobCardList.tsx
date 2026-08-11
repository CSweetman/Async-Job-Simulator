import type { Job, JobList } from "../types/types"

const JobCardList = (props: JobList) => {
  const { jobs } = props
  return (
    <div>
      {jobs.map((job) => (
        <div>
          {job.id} {job.status}
        </div>
      ))}
    </div>
  )
}

export default JobCardList
