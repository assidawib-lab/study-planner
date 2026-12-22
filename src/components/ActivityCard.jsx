function ActivityCard({ task }) {
  return (
    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 transition">
      <div className="flex justify-between items-start gap-3">
        <div>
          <p className="text-xs text-slate-400 mb-2">
            API TASK #{task.id}
          </p>

          <h3 className="font-semibold text-slate-700">
            {task.title}
          </h3>
        </div>

        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
            task.completed
              ? 'bg-green-100 text-green-700'
              : 'bg-amber-100 text-amber-700'
          }`}
        >
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>
    </div>
  )
}

export default ActivityCard