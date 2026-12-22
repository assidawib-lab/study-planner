import StatCard from '../components/StatCard'
import RecommendedTasks from '../components/RecommendedTasks'
import getSmartPriority from '../utils/smartPriority'
import { Bar } from 'react-chartjs-2'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function Dashboard({ tasks }) {
  const prioritizedTasks = getSmartPriority(tasks)
  // Menghitung jumlah tugas
  const totalTasks = tasks.length

  // Menghitung tugas yang selesai
  const completedTasks = tasks.filter(
    (task) => task.status === 'Selesai'
  ).length

  // Menghitung tugas yang belum selesai
  const unfinishedTasks = tasks.filter(
    (task) => task.status !== 'Selesai'
  ).length

  // Menghitung tugas berdasarkan status
  const notStarted = tasks.filter(
    (task) => task.status === 'Belum dimulai'
  ).length

  const inProgress = tasks.filter(
    (task) => task.status === 'Sedang dikerjakan'
  ).length

  const completed = completedTasks

  // Data untuk grafik
  const chartData = {
    labels: ['Belum dimulai', 'Sedang dikerjakan', 'Selesai'],
    datasets: [
      {
        label: 'Jumlah Tugas',
        data: [notStarted, inProgress, completed],
        backgroundColor: ['#94a3b8', '#3b82f6', '#22c55e'],
        borderRadius: 8,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  }
  
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome to Study Planner!
        </h1>

        <p className="mt-2 text-slate-500">
          Organize your study, achieve your goals.
        </p>
      </section>
      
      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard
          title="Total Tasks"
          value={totalTasks}
        />

        <StatCard
          title="Completed Tasks"
          value={completedTasks}
          color="text-green-600"
        />

        <StatCard
          title="Unfinished Tasks"
          value={unfinishedTasks}
          color="text-blue-600"
        />
      </section>


      {/* Chart */}
      <section className="bg-white p-6 rounded-xl border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-6">
          Study Progress
        </h2>

        <div className="max-w-2xl">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </section>

      {/* Smart Priority */}
      <section>
        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          Smart Priority
        </h2>

        <p className="text-slate-500 mb-4">
          Daftar tugas yang diurutkan berdasarkan prioritas dan deadline.
        </p>

        <div className="space-y-3">
          {prioritizedTasks
            .filter((task) => task.status !== 'Selesai')
            .map((task) => (
              <div
                key={task.id}
                className="bg-white border border-slate-200 rounded-xl p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {task.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {task.subject} • Deadline: {task.dueDate}
                  </p>
                </div>

                <span className="text-sm font-semibold text-blue-600">
                  {task.priority}
                </span>
              </div>
            ))}
        </div>
      </section>
      <RecommendedTasks />
    </div>
  )
}

export default Dashboard
