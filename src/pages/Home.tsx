import { Grid2x2, Rows3 } from "lucide-react"
import { useState } from "react"
import type { JobDisplayOption, Job } from "../types/types"
import JobCardList from "../components/JobCardList"
import JobRowList from "../components/JobRowList"

const Home = () => {
  const displayOptions: JobDisplayOption[] = [
    { name: "Cards", icon: Grid2x2, displayComponent: JobCardList },
    { name: "Stack", icon: Rows3, displayComponent: JobRowList },
  ]

  const [jobs, setJobs] = useState<Job[]>([])
  const [displayOption, setDisplayOption] = useState("Cards")

  const fireJob = async (job: Job) => {
    await new Promise((resolve) => setTimeout(() => resolve("Success!"), 3000))

    const newJob = { ...job }
    const seed = Math.floor(Math.random() * 5)
    if (seed === 1) {
      newJob.status = "FAILED"
    } else {
      newJob.status = "SUCCEED"
    }
    return newJob
  }

  const addJobOnClick = async () => {
    const newJob: Job = { id: crypto.randomUUID(), status: "PENDING" }
    setJobs([...jobs, newJob])
    const completeJob = await fireJob(newJob)
    setJobs((prevJobs) => prevJobs.map((job) => (job.id === completeJob.id ? completeJob : job)))
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          {displayOptions.map((option) => (
            <option.icon
              className={`cursor-pointer text-orange-400 size-8 ${displayOption === option.name ? "bg-gray-300" : "hover:bg-gray-200"}`}
              onClick={() => setDisplayOption(option.name)}
            />
          ))}
        </div>
        <button className="border-2 p-2 text-sm rounded-2xl cursor-pointer" onClick={addJobOnClick}>
          Add Job
        </button>
      </div>

      {displayOptions.map((option) => {
        const DisplayComponent = option.displayComponent
        return displayOption === option.name && <DisplayComponent jobs={jobs} />
      })}
    </div>
  )
}

export default Home
