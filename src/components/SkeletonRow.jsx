// src/components/SkeletonCard.jsx

export default function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border animate-pulse">
      
     
      <div className="flex justify-between mb-3">
        <div className="w-10 h-10 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
        <div className="w-16 h-4 bg-gray-300 dark:bg-gray-700 rounded"></div>
      </div>

     
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>

  
      <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-1/2 mb-3"></div>

      <div className="flex gap-2 mb-3">
        <div className="h-4 w-12 bg-gray-200 dark:bg-gray-600 rounded"></div>
        <div className="h-4 w-16 bg-gray-200 dark:bg-gray-600 rounded"></div>
      </div>

      <div className="flex justify-between">
        <div className="h-3 w-20 bg-gray-200 dark:bg-gray-600 rounded"></div>
        <div className="h-3 w-16 bg-gray-200 dark:bg-gray-600 rounded"></div>
      </div>
    </div>
  );
}