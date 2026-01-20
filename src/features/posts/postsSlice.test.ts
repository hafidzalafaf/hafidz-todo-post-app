import postsReducer, {
    setSearchQuery,
    setSelectedPostId,
    clearComments,
    fetchPosts,
    fetchCommentsByPostId,
} from '@/src/features/posts/postsSlice'

jest.mock('axios', () => ({
    default: {
        get: jest.fn(),
    },
}))

const initialState = {
    posts: [],
    comments: [],
    loading: false,
    error: null,
    searchQuery: '',
    selectedPostId: null,
    commentsLoading: false,
}

describe('Posts Feature', () => {
    describe('setSearchQuery', () => {
        it('should set search query', () => {
            const result = postsReducer(initialState, setSearchQuery('123'))
            expect(result.searchQuery).toBe('123')
        })
    })

    describe('setSelectedPostId', () => {
        it('should set selected post id', () => {
            const result = postsReducer(initialState, setSelectedPostId(5))
            expect(result.selectedPostId).toBe(5)
        })

        it('should set selected post id to null', () => {
            const state = { ...initialState, selectedPostId: 5 }
            const result = postsReducer(state, setSelectedPostId(null))
            expect(result.selectedPostId).toBeNull()
        })
    })

    describe('clearComments', () => {
        it('should clear comments and selected post id', () => {
            const state = {
                ...initialState,
                comments: [
                    { postId: 1, id: 1, name: 'Comment', email: 'test@test.com', body: 'Test' },
                ],
                selectedPostId: 1,
            }
            const result = postsReducer(state, clearComments())
            expect(result.comments).toEqual([])
            expect(result.selectedPostId).toBeNull()
        })
    })

    describe('fetchPosts', () => {
        it('should handle pending state', () => {
            const result = postsReducer(initialState, fetchPosts.pending(''))
            expect(result.loading).toBe(true)
            expect(result.error).toBeNull()
        })

        it('should handle fulfilled state with posts', () => {
            const mockPosts = [
                { userId: 1, id: 1, title: 'Post 1', body: 'Body 1' },
                { userId: 1, id: 2, title: 'Post 2', body: 'Body 2' },
            ]
            const result = postsReducer(initialState, fetchPosts.fulfilled(mockPosts, ''))
            expect(result.loading).toBe(false)
            expect(result.posts).toEqual(mockPosts)
        })

        it('should handle rejected state with error', () => {
            const result = postsReducer(
                initialState,
                fetchPosts.rejected(new Error('Failed'), '', undefined, 'Failed to fetch posts'),
            )
            expect(result.loading).toBe(false)
            expect(result.error).toBe('Failed to fetch posts')
        })
    })

    describe('fetchCommentsByPostId', () => {
        it('should handle pending state', () => {
            const result = postsReducer(initialState, fetchCommentsByPostId.pending('', 1))
            expect(result.commentsLoading).toBe(true)
        })

        it('should handle fulfilled state with comments', () => {
            const mockComments = [
                { postId: 1, id: 1, name: 'Comment 1', email: 'test@test.com', body: 'Test' },
                { postId: 1, id: 2, name: 'Comment 2', email: 'test2@test.com', body: 'Test 2' },
            ]
            const result = postsReducer(
                initialState,
                fetchCommentsByPostId.fulfilled(mockComments, '', 1),
            )
            expect(result.commentsLoading).toBe(false)
            expect(result.comments).toEqual(mockComments)
        })

        it('should handle rejected state with error', () => {
            const result = postsReducer(
                initialState,
                fetchCommentsByPostId.rejected(
                    new Error('Failed'),
                    '',
                    1,
                    'Failed to fetch comments',
                ),
            )
            expect(result.commentsLoading).toBe(false)
            expect(result.error).toBe('Failed to fetch comments')
        })
    })
})
