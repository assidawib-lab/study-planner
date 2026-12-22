import { useState } from 'react'

const emptyForm = {
  title: '',
  subject: '',
  description: '',
  dueDate: '',
  status: 'Belum dimulai',
  priority: 'Sedang',
}

function Manage({ tasks, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  // Mengubah nilai input
  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))
  }

  // Menyimpan tugas
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.title.trim() || !form.subject.trim() || !form.dueDate) {
      setError('Judul, mata pelajaran, dan deadline wajib diisi.')
      return
    }

    if (editingId) {
      onUpdate({
        ...form,
        id: editingId,
      })
    } else {
      onAdd(form)
    }

    setForm(emptyForm)
    setEditingId(null)
    setError('')
  }

  // Memasukkan data tugas ke form untuk diedit
  const handleEdit = (task) => {
    setForm({
      title: task.title,
      subject: task.subject,
      description: task.description,
      dueDate: task.dueDate,
      status: task.status,
      priority: task.priority,
    })

    setEditingId(task.id)
    setError('')
  }

  // Membatalkan proses edit
  const handleCancel = () => {
    setForm(emptyForm)
    setEditingId(null)
    setError('')
  }

  // Menghapus tugas dengan konfirmasi
  const handleDelete = (taskId) => {
    const confirmed = window.confirm(
      'Apakah kamu yakin ingin menghapus tugas ini?'
    )

    if (confirmed) {
      onDelete(taskId)

      if (editingId === taskId) {
        handleCancel()
      }
    }
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <section>
        <h1 className="text-3xl font-bold text-slate-800">
          Manage Tasks
        </h1>

        <p className="mt-2 text-slate-500">
          Add, edit, and organize your study tasks.
        </p>
      </section>

      {/* Form */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-5">
          {editingId ? 'Edit Task' : 'Add New Task'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-2">
              Task Title
            </label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter task title"
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Subject
            </label>

            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe your task"
              className="w-full border rounded-lg px-4 py-3"
              rows="3"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

            <div>
              <label className="block text-sm font-medium mb-2">
                Deadline
              </label>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-3 bg-white"
              >
                <option>Belum dimulai</option>
                <option>Sedang dikerjakan</option>
                <option>Selesai</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Priority
              </label>

              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-3 bg-white"
              >
                <option>Tinggi</option>
                <option>Sedang</option>
                <option>Rendah</option>
              </select>
            </div>

          </div>

          {error && (
            <p className="text-red-600 text-sm">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              {editingId ? 'Save Changes' : 'Add Task'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                className="border px-6 py-3 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </section>

      {/* Task List */}
      <section>
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Your Tasks ({tasks.length})
        </h2>

        {tasks.length === 0 ? (
          <p className="bg-white border rounded-xl p-8 text-center text-slate-500">
            No tasks yet. Add your first task above!
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-slate-800">
                    {task.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    {task.subject} · {task.status}
                  </p>

                  <p className="text-sm text-slate-400 mt-1">
                    Deadline: {task.dueDate}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(task)}
                    className="px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(task.id)}
                    className="px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  )
}

export default Manage
