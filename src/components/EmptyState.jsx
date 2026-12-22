
function EmptyState() {
  return (
    <div className="col-span-full text-center bg-white border border-slate-200 rounded-xl p-10">
      <h2 className="text-lg font-semibold text-slate-700">
        No tasks found
      </h2>

      <p className="text-slate-500 mt-2">
        Try another keyword or change the filter.
      </p>
    </div>
  )
}

export default EmptyState