import { useState } from "react"
import { jobs } from "./data"

function App() {
  const [role, setRole] = useState("")
  const [location, setLocation] = useState("")
  const [selectedJob, setSelectedJob] = useState(null)

  const filteredJobs = jobs.filter(job =>
    (role === "" || job.role === role) &&
    (location === "" || job.location === location)
  )

  return (
    <div className="container">
      <h1>Job Portal</h1>

      {/* Filters */}
      <div className="filters">
        <select onChange={e => setRole(e.target.value)}>
          <option value="">All Roles</option>
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
        </select>

        <select onChange={e => setLocation(e.target.value)}>
          <option value="">All Locations</option>
          <option value="New York">New York</option>
          <option value="London">London</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      {/* Job List */}
      {filteredJobs.map(job => (
        <div key={job.id} className="job-card">
          <h3>{job.title}</h3>
          <p>📍 {job.location}</p>
          <p>👔 {job.role}</p>
          <button onClick={() => setSelectedJob(job)}>Apply</button>
        </div>
      ))}

      {/* Apply Form */}
      {selectedJob && (
        <div className="apply-form">
          <h2>Apply for {selectedJob.title}</h2>
          <input placeholder="Your Name" />
          <input placeholder="Your Email" />
          <button onClick={() => alert("Application Submitted!")}>
            Submit Application
          </button>
        </div>
      )}
    </div>
  )
}

export default App
