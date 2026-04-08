// src/components/SummaryCards.jsx

export default function SummaryCards({ jobs }) {
  const openJobs = jobs.filter(j => j.status === "active").length;
  const totalApps = jobs.reduce((acc, j) => acc + j.applications, 0);

  return (
    <div className="flex gap-4 mb-6">
      <div className="bg-indigo-100 p-4 rounded-lg w-48">
        <h2 className="text-xl font-bold">{openJobs}</h2>
        <p>Open Jobs</p>
      </div>

      <div className="bg-yellow-100 p-4 rounded-lg w-48">
        <h2 className="text-xl font-bold">{totalApps}</h2>
        <p>Applications</p>
      </div>
    </div>
  );
}