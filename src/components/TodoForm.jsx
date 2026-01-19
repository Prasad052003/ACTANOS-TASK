import { useState } from 'react'

const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd(text.trim())
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 sm:mb-5 md:mb-6">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 md:py-3 text-sm sm:text-base rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400"
        />
        <button
          type="submit"
          className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 bg-blue-400 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
        >
          Add Todo
        </button>
      </div>
    </form>
  )
}

export default TodoForm
