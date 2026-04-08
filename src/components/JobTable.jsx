// src/components/JobTable.jsx

import JobRow from "./JobRow";

export default function JobTable({ jobs }) {
  return (
    <div className="bg-white rounded-lg">
      <div className="hidden md:grid grid-cols-4 p-3 bg-gray-100">
        <span>Jobs</span>
        <span>Status</span>
        <span>Applications</span>
        <span>Actions</span>
      </div>

      {jobs.map(job => (
        <JobRow key={job.id} job={job} />
      ))}
    </div>
  );
}