import { useState, useEffect } from 'react'
import TodoForm from '../components/TodoForm'
import TodoItem from '../components/TodoItem'

const TodoList = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : []
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    )
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-gray-50 to-slate-100 p-2 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto w-full">
        <div className="text-center mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-1 sm:mb-2 px-2">
            My Todo List
          </h1>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg px-2">
            Stay organized and get things done!
          </p>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg border border-gray-200 mx-2 sm:mx-0">
          <TodoForm onAdd={addTodo} />

          {todos.length === 0 ? (
            <div className="text-center py-8 sm:py-10 md:py-12">
              <p className="text-gray-500 text-sm sm:text-base md:text-lg">
                No todos yet. Add one to get started!
              </p>
            </div>
          ) : (
            <>
              <div className="mb-3 sm:mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0 text-gray-700">
                <p className="font-semibold text-sm sm:text-base">
                  {completedCount} of {totalCount} completed
                </p>
                {completedCount > 0 && (
                  <button
                    onClick={() =>
                      setTodos(todos.filter((todo) => !todo.completed))
                    }
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-red-200 hover:bg-red-300 text-red-800 rounded-lg text-xs sm:text-sm transition-colors w-full sm:w-auto"
                  >
                    Clear Completed
                  </button>
                )}
              </div>

              <div className="space-y-2 sm:space-y-3">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default TodoList
