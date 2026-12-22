import { Link } from 'react-router-dom'

function TaskCard({ task }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition">
      <div className="flex justify-between items-start gap-3">
        <div>
          <p className="text-sm text-blue-600 font-medium">
            {task.subject}
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-2">
            {task.title}
          </h2>
        </div>

        <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
          {task.priority}
        </span>
      </div>

      <p className="text-sm text-slate-500 mt-3">
        {task.description}
      </p>

      <div className="mt-5 flex justify-between items-center gap-3">
        <span className="text-sm text-slate-500">
          {task.status}
        </span>

        <Link
          to={`/explore/${task.id}`}
          className="text-blue-600 font-semibold hover:underline"
        >
          View Detail →
        </Link>
      </div>
    </div>
  )
}

export default TaskCard
