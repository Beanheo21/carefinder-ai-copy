export default function HospitalCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 animate-pulse">
      {/* Badge row */}
      <div className="flex gap-2 mb-3">
        <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded-md" />
        <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded-md" />
      </div>
      {/* Title */}
      <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-md mb-2" />
      {/* Star row */}
      <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded-md mb-5" />
      {/* Address */}
      <div className="flex gap-3 mb-3">
        <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded-full shrink-0 mt-0.5" />
        <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded-md" />
      </div>
      {/* Phone */}
      <div className="flex gap-3 mb-5">
        <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded-full shrink-0" />
        <div className="h-4 w-1/3 bg-gray-200 dark:bg-gray-700 rounded-md" />
      </div>
      {/* Specialties */}
      <div className="flex gap-1.5 mb-5">
        {[60, 80, 50].map((w, i) => (
          <div key={i} className="h-6 bg-gray-100 dark:bg-gray-700 rounded-md" style={{ width: w }} />
        ))}
      </div>
      {/* Buttons */}
      <div className="flex gap-3">
        <div className="h-10 flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg" />
        <div className="h-10 flex-1 bg-gray-200 dark:bg-gray-600 rounded-lg" />
      </div>
    </div>
  );
}