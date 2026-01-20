import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
    return (
        <div className="min-h-screen bg-linear-to-b from-white to-blue-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-20">
                <div className="text-center mb-8 sm:mb-12">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
                        Y-Venture Technical Test
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8">
                        Building clean, scalable, and maintainable frontend experiences with modern
                        web technologies.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
                    <Link
                        href="/todos"
                        className="group bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-4 mb-4 justify-center h-24 sm:h-32">
                            <Image
                                src={'/list.svg'}
                                width={150}
                                height={150}
                                alt="Task Image"
                                className="max-w-full h-auto"
                            />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center">
                            Todos
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 text-center mt-2">
                            Manage your tasks with add, complete, and delete features. Data persists
                            in localStorage.
                        </p>
                    </Link>

                    <Link
                        href="/posts"
                        className="group bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6 sm:p-8"
                    >
                        <div className="flex items-center gap-4 mb-4 justify-center h-24 sm:h-32">
                            <Image
                                src={'/news.svg'}
                                width={150}
                                height={150}
                                alt="Task Image"
                                className="max-w-full h-auto"
                            />
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center">
                            Posts
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 text-center mt-2">
                            Browse posts from JSONPlaceholder API with search by ID and comment
                            viewing.
                        </p>
                    </Link>
                </div>
            </div>
        </div>
    )
}
