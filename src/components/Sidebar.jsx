// src/components/Sidebar.jsx

export default function Sidebar() {
  return (
    <div className="hidden md:block w-64 bg-white dark:bg-gray-900 border-r p-4 min-h-screen">
      <h2 className="font-bold mb-6">EMPLOYERS DASHBOARD</h2>

      <ul className="space-y-4 text-gray-600">
        <li className="text-indigo-600 font-semibold">Overview</li>
        <li>Employers profile</li>
        <li>Post a Job</li>
        <li>My Jobs</li>
        <li>Saved Candidate</li>
        <li>Plans & Billing</li>
        <li>Settings</li>
      </ul>
    </div>
  );
}