import { useState } from 'react'

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editText.trim()) {
      onEdit(todo.id, editText.trim())
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  return (
    <div className="bg-gray-50 rounded-lg p-2 sm:p-3 md:p-4 shadow-sm hover:bg-gray-100 transition-all duration-200 border border-gray-200">
      {isEditing ? (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 text-sm sm:text-base rounded-lg bg-white text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 sm:flex-none px-3 sm:px-4 py-1.5 sm:py-2 bg-green-400 hover:bg-green-500 text-white rounded-lg text-sm sm:text-base transition-colors"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded-lg text-sm sm:text-base transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto flex-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
              className="w-4 h-4 sm:w-5 sm:h-5 rounded cursor-pointer accent-blue-400 flex-shrink-0"
            />
            <span
              className={`flex-1 text-gray-800 text-sm sm:text-base break-words ${
                todo.completed
                  ? 'line-through opacity-60'
                  : 'font-medium'
              }`}
            >
              {todo.text}
            </span>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-1.5 bg-blue-300 hover:bg-blue-400 text-blue-900 rounded-lg text-xs sm:text-sm transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="flex-1 sm:flex-none px-2 sm:px-3 py-1 sm:py-1.5 bg-red-200 hover:bg-red-300 text-red-800 rounded-lg text-xs sm:text-sm transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TodoItem
