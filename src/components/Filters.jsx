

export default function Filters({ search, setSearch }) {
  return (
    <input
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border p-2 rounded mb-4 w-full md:w-1/3"
    />
  );
}