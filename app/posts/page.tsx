'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAppDispatch, useAppSelector } from '@/src/store/hooks'
import {
    fetchPosts,
    fetchCommentsByPostId,
    setSearchQuery,
    setSelectedPostId,
    clearComments,
} from '@/src/features/posts/postsSlice'
import { Loader } from '@/src/components/Loader'
import { ErrorState } from '@/src/components/ErrorState'
import { EmptyState } from '@/src/components/EmptyState'
import { toast } from 'sonner'

export default function PostsPage() {
    const dispatch = useAppDispatch()
    const posts = useAppSelector(state => state.posts.posts)
    const comments = useAppSelector(state => state.posts.comments)
    const loading = useAppSelector(state => state.posts.loading)
    const commentsLoading = useAppSelector(state => state.posts.commentsLoading)
    const error = useAppSelector(state => state.posts.error)
    const selectedPostId = useAppSelector(state => state.posts.selectedPostId)

    const [searchInput, setSearchInput] = useState('')

    useEffect(() => {
        dispatch(fetchPosts())
    }, [dispatch])

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (searchInput.trim()) {
            const postId = parseInt(searchInput.trim(), 10)
            if (!isNaN(postId)) {
                const post = posts.find(p => p.id === postId)
                if (post) {
                    dispatch(setSelectedPostId(postId))
                    dispatch(setSearchQuery(searchInput.trim()))
                    dispatch(fetchCommentsByPostId(postId))
                } else {
                    toast.info('Post not found')
                }
            } else {
                toast.warning('Please enter a valid post ID')
            }
        }
    }

    const handleClearSearch = () => {
        setSearchInput('')
        dispatch(setSearchQuery(''))
        dispatch(clearComments())
    }

    const selectedPost = selectedPostId ? posts.find(p => p.id === selectedPostId) : null

    const displayPosts = selectedPost ? [selectedPost] : posts

    return (
        <div className="min-h-screen bg-linear-to-b from-white to-blue-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                        Posts
                    </h1>
                    <Link
                        href="/"
                        className="text-blue-600 hover:text-blue-800 text-sm sm:text-base md:text-lg font-medium whitespace-nowrap"
                    >
                        ← Back to Home
                    </Link>
                </div>

                {/* Search*/}
                <form onSubmit={handleSearch} className="mb-6 sm:mb-8">
                    <div className="flex flex-col sm:flex-row gap-2">
                        <input
                            type="number"
                            value={searchInput}
                            onChange={e => setSearchInput(e.target.value)}
                            placeholder="Search by post ID..."
                            min="1"
                            className="flex-1 px-4 py-2 sm:py-3 rounded-lg border text-sm sm:text-base text-gray-800 border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="submit"
                            className="px-6 py-2 sm:py-3 bg-blue-600 text-white text-sm sm:text-base rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            Search
                        </button>
                        {selectedPost && (
                            <button
                                type="button"
                                onClick={handleClearSearch}
                                className="px-6 py-2 sm:py-3 bg-gray-400 text-white text-sm sm:text-base rounded-lg hover:bg-gray-500 transition-colors font-medium"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </form>

                {/* Loading */}
                {loading && <Loader />}

                {/* Error */}
                {error && !loading && <ErrorState message={error} />}

                {/* Posts */}
                {!loading && !error && displayPosts.length === 0 && (
                    <EmptyState message="No posts found" icon="search" />
                )}

                {!loading && !error && displayPosts.length > 0 && (
                    <div className="space-y-4 sm:space-y-6">
                        {displayPosts.map(post => (
                            <div
                                key={post.id}
                                className="bg-white rounded-lg shadow-lg overflow-hidden"
                            >
                                {/* Content */}
                                <div className="p-4 sm:p-6">
                                    <div className="flex flex-col gap-2 mb-4">
                                        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 line-clamp-2">
                                            {post.title}
                                        </h2>
                                        <p className="text-xs sm:text-sm text-gray-500">
                                            Post ID: {post.id}
                                        </p>
                                    </div>
                                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed line-clamp-3 sm:line-clamp-none">
                                        {post.body}
                                    </p>
                                </div>

                                {/* Comments */}
                                {selectedPost && selectedPost.id === post.id && (
                                    <div className="border-t border-gray-200 bg-gray-50">
                                        <div className="p-4 sm:p-6">
                                            <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-4">
                                                Comments ({comments.length})
                                            </h3>

                                            {commentsLoading && <Loader />}

                                            {!commentsLoading && comments.length === 0 && (
                                                <EmptyState message="No comments for this post" />
                                            )}

                                            {!commentsLoading && comments.length > 0 && (
                                                <div className="space-y-3 sm:space-y-4">
                                                    {comments.map(comment => (
                                                        <div
                                                            key={comment.id}
                                                            className="bg-white rounded-lg p-3 sm:p-4 border border-gray-200"
                                                        >
                                                            <div className="flex flex-col gap-2">
                                                                <h4 className="font-semibold text-sm sm:text-base text-gray-900">
                                                                    {comment.name}
                                                                </h4>
                                                                <p className="text-xs sm:text-sm text-gray-500 break-all">
                                                                    {comment.email}
                                                                </p>
                                                                <p className="text-xs sm:text-sm text-gray-700">
                                                                    {comment.body}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Show Comments Button */}
                                {selectedPost && selectedPost.id !== post.id && (
                                    <div className="border-t border-gray-200 bg-gray-50 p-4 sm:p-6">
                                        <button
                                            onClick={() => {
                                                dispatch(setSelectedPostId(post.id))
                                                dispatch(fetchCommentsByPostId(post.id))
                                            }}
                                            className="text-blue-600 hover:text-blue-800 font-medium text-sm sm:text-base"
                                        >
                                            Show Comments
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Info */}
                {!selectedPost && posts.length > 0 && (
                    <div className="mt-8 sm:mt-12 bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6">
                        <h3 className="text-base sm:text-lg font-bold text-blue-900 mb-2">
                            💡 Tip
                        </h3>
                        <p className="text-sm sm:text-base text-blue-800">
                            Search by post ID (1-100) to view the post and its related comments.
                            Data is fetched from JSONPlaceholder API.
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}
