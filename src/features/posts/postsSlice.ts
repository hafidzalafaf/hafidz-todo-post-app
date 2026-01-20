import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'

export interface Post {
    userId: number
    id: number
    title: string
    body: string
}

export interface Comment {
    postId: number
    id: number
    name: string
    email: string
    body: string
}

interface PostsState {
    posts: Post[]
    comments: Comment[]
    loading: boolean
    error: string | null
    searchQuery: string
    selectedPostId: number | null
    commentsLoading: boolean
}

const initialState: PostsState = {
    posts: [],
    comments: [],
    loading: false,
    error: null,
    searchQuery: '',
    selectedPostId: null,
    commentsLoading: false,
}

// fetch all posts
export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (_, { rejectWithValue }) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
        return response.data
    } catch {
        return rejectWithValue('Failed to fetch posts')
    }
})

// fetch comments
export const fetchCommentsByPostId = createAsyncThunk(
    'posts/fetchCommentsByPostId',
    async (postId: number, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `https://jsonplaceholder.typicode.com/comments?postId=${postId}`,
            )
            return response.data
        } catch {
            return rejectWithValue('Failed to fetch comments')
        }
    },
)

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload
        },
        setSelectedPostId: (state, action: PayloadAction<number | null>) => {
            state.selectedPostId = action.payload
        },
        clearComments: state => {
            state.comments = []
            state.selectedPostId = null
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchPosts.pending, state => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.loading = false
                state.posts = action.payload
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })

        builder
            .addCase(fetchCommentsByPostId.pending, state => {
                state.commentsLoading = true
                state.error = null
            })
            .addCase(fetchCommentsByPostId.fulfilled, (state, action) => {
                state.commentsLoading = false
                state.comments = action.payload
            })
            .addCase(fetchCommentsByPostId.rejected, (state, action) => {
                state.commentsLoading = false
                state.error = action.payload as string
            })
    },
})

export const { setSearchQuery, setSelectedPostId, clearComments } = postsSlice.actions
export default postsSlice.reducer
