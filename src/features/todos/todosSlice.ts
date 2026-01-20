import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Todo {
    id: number
    text: string
    completed: boolean
}

export type FilterType = 'all' | 'completed' | 'pending'

interface TodosState {
    items: Todo[]
    filter: FilterType
    nextId: number
}

const initialState: TodosState = {
    items: [],
    filter: 'all',
    nextId: 1,
}

const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<string>) => {
            state.items.push({
                id: state.nextId,
                text: action.payload,
                completed: false,
            })
            state.nextId += 1
        },

        toggleTodo: (state, action: PayloadAction<number>) => {
            const todo = state.items.find(item => item.id === action.payload)
            if (todo) {
                todo.completed = !todo.completed
            }
        },

        deleteTodo: (state, action: PayloadAction<number>) => {
            state.items = state.items.filter(item => item.id !== action.payload)
        },

        setFilter: (state, action: PayloadAction<FilterType>) => {
            state.filter = action.payload
        },

        initializeFromStorage: (state, action: PayloadAction<TodosState>) => {
            return action.payload
        },
    },
})

export const { addTodo, toggleTodo, deleteTodo, setFilter, initializeFromStorage } =
    todosSlice.actions
export default todosSlice.reducer
