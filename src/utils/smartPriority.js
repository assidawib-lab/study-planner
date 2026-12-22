function getSmartPriority(tasks) {
  const priorityOrder = {
    Tinggi: 1,
    Sedang: 2,
    Rendah: 3,
  }

  return [...tasks].sort((a, b) => {
    const priorityDifference =
      priorityOrder[a.priority] - priorityOrder[b.priority]

    if (priorityDifference !== 0) {
      return priorityDifference
    }

    return new Date(a.dueDate) - new Date(b.dueDate)
  })
}

export default getSmartPriority