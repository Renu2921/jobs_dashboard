// src/components/JobRow.jsx

import { useState } from "react";
import ActionMenu from "./ActiveMenu";


export default function JobRow({ job }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="grid md:grid-cols-4 p-4 border-b items-center">
      <div>
        <p>{job.title}</p>
        <p className="text-sm text-gray-500">
          {job.type} • {job.daysRemaining} days
        </p>
      </div>

      <span className="text-green-500">{job.status}</span>

      <span>{job.applications}</span>

      <div className="flex justify-between gap-2 items-center relative ">
        <button className="bg-indigo-100 px-3 py-1 rounded">
          View Job
        </button>

        <button onClick={() => setOpen(!open)}>⋮</button>

        {open && <ActionMenu/>}
      </div>
    </div>
  );
}