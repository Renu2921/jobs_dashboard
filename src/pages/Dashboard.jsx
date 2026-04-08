// src/pages/Dashboard.jsx

import { useState, useMemo } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import SummaryCards from "../components/SummaryCards";
import Tabs from "../components/Tabs";
import Filters from "../components/Filters";
import JobTable from "../components/JobTable";
import { jobsData } from "../utils/jobsData";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("active");
  const [search, setSearch] = useState("");

  const filteredJobs = useMemo(() => {
    return jobsData.filter(job => {
      const matchTab = job.status === activeTab;
      const matchSearch = job.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchTab && matchSearch;
    });
  }, [activeTab, search]);

  return (
    <div className="flex flex-col md:flex-row">
      <Sidebar />

      <div className="flex-1 p-4 md:p-6">
        <Header />

        <SummaryCards jobs={jobsData} />

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <Filters search={search} setSearch={setSearch} />

        <JobTable jobs={filteredJobs} />
      </div>
    </div>
  );
}