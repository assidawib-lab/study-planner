import { BrowserRouter, Routes, Route } from 'react-router-dom'
import initialTasks from './data/tasks'
import useLocalStorage from './hooks/useLocalStorage'

import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import TaskDetail from './pages/TaskDetail'
import Manage from './pages/Manage'
import About from './pages/About'

function App() {
  const [tasks, setTasks] = useLocalStorage(
    'study-planner-tasks', 
    initialTasks
  )

  function addTask(newTask) {
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        ...newTask,
        id: `task-${Date.now()}`,
      },
    ])
  }

  function updateTask(updatedTask) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    )
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    )
  }

  return (
    <BrowserRouter>
      <Navbar />

      <main className="max-w-6xl mx-auto px-8 py-10">
        <Routes>
          <Route
            path="/"
            element={<Dashboard tasks={tasks} />}
          />

          <Route
            path="/explore"
            element={<Explore tasks={tasks} />}
          />

          <Route
            path="/explore/:id"
            element={<TaskDetail tasks={tasks} />}
          />

          <Route
            path="/manage"
            element={
              <Manage
                tasks={tasks}
                onAdd={addTask}
                onUpdate={updateTask}
                onDelete={deleteTask}
              />
            }
          />

          <Route path="/about" element={<About />} />

          <Route
            path="*"
            element={
              <h1 className="text-2xl font-bold">
                404 - Page Not Found
              </h1>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
