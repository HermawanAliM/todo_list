function InputTask() {
  return(
<main className="bg-purple-400 min-h-screen flex justify-center">
  <div className="bg-white p-6 rounded-2xl shadow-lg w-3/4 mt-5">

    <div className="flex items-center space-x-2">
      <input
        type="text"
        placeholder="Apa yang kamu lakukan hari ini?"
        className="flex-1 border border-purple-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-400 rounded-lg px-3 py-2 outline-none"
      />
      <button
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-4 py-2 rounded-lg transition"
      >
        Tambah
      </button>
    </div>
  </div>
</main>


  )
}

export default InputTask