function About() {
  const features = [
    {
      title: 'Task Management',
      description: 'Menambahkan, mengedit, dan menghapus tugas belajar.',
    },
    {
      title: 'Smart Priority',
      description: 'Mengurutkan tugas berdasarkan prioritas dan deadline.',
    },
    {
      title: 'Progress Tracking',
      description: 'Memantau perkembangan tugas melalui Dashboard.',
    },
    {
      title: 'Search and Filter',
      description: 'Mencari tugas dan menyaring berdasarkan status.',
    },
    {
      title: 'Local Storage',
      description: 'Menyimpan data tugas agar tetap tersedia setelah refresh.',
    },
    {
      title: 'API Integration',
      description: 'Mengambil contoh aktivitas belajar dari API.',
    },
  ]

  const technologies = [
    'React',
    'JavaScript',
    'Vite',
    'Tailwind CSS',
    'React Router DOM',
    'Chart.js',
    'JSONPlaceholder API',
  ]

  return (
    <div className="space-y-8">

      {/* Header */}
      <section className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
        <div className="text-5xl mb-4">📚</div>

        <h1 className="text-3xl font-bold text-slate-800">
          About Study Planner
        </h1>

        <p className="text-slate-500 mt-3 max-w-2xl mx-auto">
          Aplikasi sederhana untuk membantu siswa mengatur,
          mengelola, dan memprioritaskan aktivitas belajar.
        </p>
      </section>

      {/* Project Overview */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-3">
          Tentang Aplikasi
        </h2>

        <p className="text-slate-600 leading-relaxed">
          Study Planner merupakan aplikasi pengelola tugas belajar
          yang dirancang untuk membantu siswa mengatur aktivitas
          akademik dengan lebih terstruktur.
          Melalui aplikasi ini, siswa dapat mencatat tugas,
          menentukan deadline, mengatur prioritas, dan memantau
          perkembangan pengerjaan tugas.
        </p>
      </section>

      {/* Goals */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-3">
          Tujuan Aplikasi
        </h2>

        <ul className="list-disc pl-6 space-y-2 text-slate-600">
          <li>Membantu siswa mengatur tugas sekolah.</li>
          <li>Mempermudah pemantauan perkembangan tugas.</li>
          <li>Membantu menentukan prioritas pengerjaan tugas.</li>
          <li>Meningkatkan keteraturan dalam belajar.</li>
        </ul>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Fitur Utama
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-slate-200 rounded-xl p-5"
            >
              <h3 className="font-bold text-slate-800">
                {feature.title}
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Technologies Used
        </h2>

        <div className="flex flex-wrap gap-3">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="bg-blue-600 text-white rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold">
          Organize Your Study, Achieve Your Goals!
        </h2>

        <p className="mt-3 text-blue-100">
          Study Planner helps you stay organized and manage
          your learning activities.
        </p>
      </section>

    </div>
  )
}

export default About