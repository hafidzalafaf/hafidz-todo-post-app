import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ReduxProvider } from './providers'
import { Toaster } from 'sonner'
import './globals.css'

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
})

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: 'Y-Venture Technical Test',
    description:
        'A production-ready frontend technical test built with Next.js, Redux, and TypeScript',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <Toaster position="top-right" />
                <ReduxProvider>{children}</ReduxProvider>
            </body>
        </html>
    )
}
