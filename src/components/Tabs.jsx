// src/components/Tabs.jsx

export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = ["active", "draft", "closed"];

  return (
    <div className="flex gap-6 border-b mb-4">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`pb-2 capitalize ${
            activeTab === tab
              ? "border-b-2 border-indigo-500 text-indigo-600"
              : "text-gray-500"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}