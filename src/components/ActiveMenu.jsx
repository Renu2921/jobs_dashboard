

export default function ActionMenu() {
  return (
    <div className="absolute right-0 top-8 bg-white shadow rounded p-2">
      <p className="p-2 hover:bg-gray-100">Edit Job</p>
      <p className="p-2 text-red-500 hover:bg-gray-100">
        Delete Job
      </p>
    </div>
  );
}