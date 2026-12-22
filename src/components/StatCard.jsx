function StatCard({ title, value, color = 'text-slate-800' }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h2 className={`text-3xl font-bold mt-2 ${color}`}>
        {value}
      </h2>
    </div>
  )
}

export default StatCard
