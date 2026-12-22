
function FilterStatus({ selectedStatus, setSelectedStatus }) {
  return (
    <select
      value={selectedStatus}
      onChange={(e) => setSelectedStatus(e.target.value)}
      className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
    >
      <option value="Semua">All Status</option>
      <option value="Belum dimulai">Belum dimulai</option>
      <option value="Sedang dikerjakan">Sedang dikerjakan</option>
      <option value="Selesai">Selesai</option>
    </select>
  )
}

export default FilterStatus
