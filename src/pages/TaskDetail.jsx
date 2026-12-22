
import { useParams, Link } from 'react-router-dom'

function TaskDetail({ tasks }) {
  // Mengambil ID dari URL
  const { id } = useParams()

  // Mencari tugas berdasarkan ID
  const task = tasks.find((item) => item.id === id)

  // Jika tugas tidak ditemukan
  if (!task) {
    return (
      <div className="text-center py-16">
        <h1 className="text-3xl font-bold text-slate-800">
          Task Not Found
        </h1>

        <p className="text-slate-500 mt-3">
          Task with ID "{id}" does not exist.
        </p>

        <Link
          to="/explore"
          className="inline-block mt-6 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          Back to Explore
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      <Link
        to="/explore"
        className="text-blue-600 hover:underline"
      >
        ← Back to Explore
      </Link>

      <div className="bg-white border border-slate-200 rounded-2xl p-8">

        <p className="text-blue-600 font-semibold">
          {task.subject}
        </p>

        <h1 className="text-3xl font-bold text-slate-800 mt-3">
          {task.title}
        </h1>

        <p className="text-slate-500 mt-4">
          {task.description}
        </p>

        <div className="border-t border-slate-200 mt-8 pt-6 space-y-4">

          <div className="flex justify-between">
            <span className="text-slate-500">Deadline</span>
            <span className="font-medium">{task.dueDate}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Status</span>
            <span className="font-medium">{task.status}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Priority</span>
            <span className="font-medium">{task.priority}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Task ID</span>
            <span className="font-medium">{task.id}</span>
          </div>

        </div>
      </div>
    </div>
  )
}

export default TaskDetail
