import { useEffect, useState } from 'react'
import ActivityCard from './ActivityCard'
import LoadingState from './LoadingState'
import ErrorState from './ErrorState'

function RecommendedTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Gagal mengambil data')
        }

        return response.json()
      })
      .then((data) => {
        setTasks(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Terjadi kesalahan saat mengambil data.')
        setLoading(false)
      })
  }, [])

  return (
    <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">
          Sample Activities
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Explore sample activities retrieved from the API.
        </p>
      </div>

      {loading && (
        <LoadingState message="Loading activities..." />
      )}

      {error && (
        <ErrorState message={error} />
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <ActivityCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </section>
  )
}

export default RecommendedTasks