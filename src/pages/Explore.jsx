import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import TaskCard from '../components/TaskCard'
import FilterStatus from '../components/FilterStatus'
import EmptyState from '../components/EmptyState'

function Explore({ tasks }) {
  const [search, setSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('Semua')

  // Filter tugas berdasarkan pencarian dan status
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesStatus =
      selectedStatus === 'Semua' ||
      task.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-8">

      {/* Header */}
      <section>
        <h1 className="text-3xl font-bold text-slate-800">
          Explore Tasks
        </h1>

        <p className="text-slate-500 mt-2">
          Find and manage your study activities.
        </p>
      </section>

      {/* Search and Filter */}
      <section className="flex flex-col sm:flex-row gap-4">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterStatus
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />
      </section>

      {/* Task List */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
            />
          ))
        ) : (
          <EmptyState />
        )}
      </section>

      {/* Task Counter */}
      <p className="text-sm text-slate-500">
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>

    </div>
  )
}

export default Explore