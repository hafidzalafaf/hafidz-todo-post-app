'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAppDispatch, useAppSelector } from '@/src/store/hooks'
import {
    addTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    initializeFromStorage,
    type FilterType,
} from '@/src/features/todos/todosSlice'
import { EmptyState } from '@/src/components/EmptyState'

const TODOS_STORAGE_KEY = 'y-venture-todos'

export default function TodosPage() {
    const dispatch = useAppDispatch()
    const todos = useAppSelector(state => state.todos.items)
    const filter = useAppSelector(state => state.todos.filter)
    const [input, setInput] = useState('')
    const [hydrated, setHydrated] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem(TODOS_STORAGE_KEY)
        if (stored) {
            try {
                const parsed = JSON.parse(stored)
                dispatch(initializeFromStorage(parsed))
            } catch (error) {
                console.error('Failed to parse stored todos:', error)
            }
        }
        setHydrated(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (hydrated) {
            const state = { items: todos, filter, nextId: Math.max(...todos.map(t => t.id), 0) + 1 }
            localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(state))
        }
    }, [todos, filter, hydrated])

    const filteredTodos = todos.filter(todo => {
        if (filter === 'completed') return todo.completed
        if (filter === 'pending') return !todo.completed
        return true
    })

    const handleAddTodo = (e: React.FormEvent) => {
        e.preventDefault()
        if (input.trim()) {
            dispatch(addTodo(input.trim()))
            setInput('')
        }
    }

    if (!hydrated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-linear-to-b from-white to-blue-200">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                        My Todos
                    </h1>
                    <Link
                        href="/"
                        className="text-blue-600 hover:text-blue-800 text-sm sm:text-base md:text-lg font-medium whitespace-nowrap"
                    >
                        ← Back to Home
                    </Link>
                </div>

                {/* Add Todo */}
                <form onSubmit={handleAddTodo} className="mb-6 sm:mb-8">
                    <div className="flex flex-col sm:flex-row gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Add a new task..."
                            className="flex-1 px-4 py-2 sm:py-3 rounded-lg border text-sm sm:text-base text-gray-800 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-6 py-2 sm:py-3 bg-blue-600 text-white text-sm sm:text-base rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            Add
                        </button>
                    </div>
                </form>

                {/* Stats */}
                {todos.length > 0 && (
                    <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow p-3 sm:p-4 text-center">
                            <div className="text-lg sm:text-2xl font-bold text-gray-900">
                                {todos.length}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-600">Total</div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-3 sm:p-4 text-center">
                            <div className="text-lg sm:text-2xl font-bold text-blue-600">
                                {todos.filter(t => t.completed).length}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-600">Completed</div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-3 sm:p-4 text-center">
                            <div className="text-lg sm:text-2xl font-bold text-orange-600">
                                {todos.filter(t => !t.completed).length}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-600">Pending</div>
                        </div>
                    </div>
                )}

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                    {(['all', 'completed', 'pending'] as const).map(f => (
                        <button
                            key={f}
                            onClick={() => dispatch(setFilter(f as FilterType))}
                            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 rounded-lg transition-colors font-medium text-sm sm:text-base capitalize ${
                                filter === f
                                    ? 'bg-blue-400 text-white'
                                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* Todo List */}
                <div className="space-y-2">
                    {filteredTodos.length === 0 ? (
                        <EmptyState message="No todos yet. Add one to get started!" />
                    ) : (
                        filteredTodos.map(todo => (
                            <div
                                key={todo.id}
                                className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 sm:p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                            >
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => dispatch(toggleTodo(todo.id))}
                                    className="w-5 h-5 text-blue-600 rounded cursor-pointer"
                                />
                                <span
                                    className={`flex-1 text-sm sm:text-base break-words ${
                                        todo.completed
                                            ? 'line-through text-gray-400'
                                            : 'text-gray-900'
                                    }`}
                                >
                                    {todo.text}
                                </span>
                                <button
                                    onClick={() => dispatch(deleteTodo(todo.id))}
                                    className="w-full sm:w-auto text-red-600 hover:text-red-800 font-medium text-sm py-2 sm:py-0"
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}
