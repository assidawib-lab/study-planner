function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="flex items-center gap-3 py-4">
      <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />

      <p className="text-slate-500 text-sm">
        {message}
      </p>
    </div>
  )
}

export default LoadingState
