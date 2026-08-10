export default function HospitalDetailSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-6 animate-pulse">
      {/* Header card */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 p-8 mb-6">
        <div className="flex gap-2 mb-3">
          <div className="h-5 w-28 bg-gray-200 dark:bg-gray-700 rounded-md" />
          <div className="h-5 w-20 bg-gray-200 dark:bg-gray-700 rounded-md" />
        </div>
        <div className="h-8 w-2/3 bg-gray-200 dark:bg-gray-700 rounded-md mb-4" />
        <div className="h-5 w-40 bg-gray-200 dark:bg-gray-700 rounded-md mb-6" />
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-md" />
            <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-md" />
            <div className="h-4 w-1/3 bg-gray-200 dark:bg-gray-700 rounded-md" />
          </div>
          <div className="flex gap-3">
            <div className="h-10 flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg" />
            <div className="h-10 flex-1 bg-gray-200 dark:bg-gray-600 rounded-lg" />
          </div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
            <div className="h-5 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-md mb-4" />
            <div className="flex flex-wrap gap-2">
              {[70, 90, 60, 80].map((w, j) => (
                <div key={j} className="h-6 bg-gray-100 dark:bg-gray-700 rounded-md" style={{ width: w }} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Reviews card */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 p-8">
        <div className="h-7 w-48 bg-gray-200 dark:bg-gray-700 rounded-md mb-6" />
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full" />
                <div className="space-y-1.5">
                  <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded-md" />
                  <div className="h-3 w-32 bg-gray-100 dark:bg-gray-700 rounded-md" />
                </div>
              </div>
              <div className="h-4 w-full bg-gray-100 dark:bg-gray-700 rounded-md mb-2" />
              <div className="h-4 w-3/4 bg-gray-100 dark:bg-gray-700 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}