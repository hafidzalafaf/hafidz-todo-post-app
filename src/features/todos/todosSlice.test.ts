import todosReducer, {
    addTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
    type FilterType,
} from '@/src/features/todos/todosSlice'

describe('Todos Feature', () => {
    describe('addTodo', () => {
        it('should add a new todo item', () => {
            const initialState = { items: [], filter: 'all' as FilterType, nextId: 1 }
            const result = todosReducer(initialState, addTodo('Learn React'))
            expect(result.items).toHaveLength(1)
            expect(result.items[0].text).toBe('Learn React')
            expect(result.items[0].completed).toBe(false)
        })

        it('should auto-increment todo IDs', () => {
            let state: ReturnType<typeof todosReducer> = { items: [], filter: 'all' as FilterType, nextId: 1 }
            state = todosReducer(state, addTodo('Task 1'))
            state = todosReducer(state, addTodo('Task 2'))
            expect(state.items[0].id).toBe(1)
            expect(state.items[1].id).toBe(2)
        })
    })

    describe('toggleTodo', () => {
        it('should toggle todo completion status', () => {
            const initialState = {
                items: [{ id: 1, text: 'Task', completed: false }],
                filter: 'all' as FilterType,
                nextId: 2,
            }
            const result = todosReducer(initialState, toggleTodo(1))
            expect(result.items[0].completed).toBe(true)
        })

        it('should toggle back to incomplete', () => {
            const initialState = {
                items: [{ id: 1, text: 'Task', completed: true }],
                filter: 'all' as FilterType,
                nextId: 2,
            }
            const result = todosReducer(initialState, toggleTodo(1))
            expect(result.items[0].completed).toBe(false)
        })
    })

    describe('deleteTodo', () => {
        it('should remove todo by id', () => {
            const initialState = {
                items: [
                    { id: 1, text: 'Task 1', completed: false },
                    { id: 2, text: 'Task 2', completed: false },
                ],
                filter: 'all' as FilterType,
                nextId: 3,
            }
            const result = todosReducer(initialState, deleteTodo(1))
            expect(result.items).toHaveLength(1)
            expect(result.items[0].id).toBe(2)
        })
    })

    describe('setFilter', () => {
        it('should change filter to completed', () => {
            const initialState = { items: [], filter: 'all' as FilterType, nextId: 1 }
            const result = todosReducer(initialState, setFilter('completed'))
            expect(result.filter).toBe('completed')
        })

        it('should change filter to pending', () => {
            const initialState = { items: [], filter: 'all' as FilterType, nextId: 1 }
            const result = todosReducer(initialState, setFilter('pending'))
            expect(result.filter).toBe('pending')
        })

        it('should change filter to all', () => {
            const initialState = { items: [], filter: 'completed' as FilterType, nextId: 1 }
            const result = todosReducer(initialState, setFilter('all'))
            expect(result.filter).toBe('all')
        })
    })
})
