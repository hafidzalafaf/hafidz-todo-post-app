'use client'

interface ErrorStateProps {
    message?: string
}

export const ErrorState = ({ message = 'Something went wrong' }: ErrorStateProps) => {
    return (
        <div className="flex justify-center items-center py-8 sm:py-12 px-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 sm:p-6 max-w-md w-full">
                <div className="flex items-center gap-3">
                    <div className="text-red-600 shrink-0">
                        <svg
                            className="w-5 h-5 sm:w-6 sm:h-6"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                            ></path>
                        </svg>
                    </div>
                    <p className="text-red-800 font-medium text-sm sm:text-base">{message}</p>
                </div>
            </div>
        </div>
    )
}
