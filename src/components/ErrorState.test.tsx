import React from 'react'
import { render, screen } from '@testing-library/react'
import { ErrorState } from '@/src/components/ErrorState'

describe('ErrorState Component', () => {
    it('should render with default error message', () => {
        render(<ErrorState />)
        expect(screen.getByText('Something went wrong')).toBeInTheDocument()
    })

    it('should render with custom error message', () => {
        const customMessage = 'Failed to load data'
        render(<ErrorState message={customMessage} />)
        expect(screen.getByText(customMessage)).toBeInTheDocument()
    })

    it('should have error styling', () => {
        const { container } = render(<ErrorState />)
        const errorBox = container.querySelector('.bg-red-50')
        expect(errorBox).toBeInTheDocument()
        expect(errorBox).toHaveClass('border-red-200')
    })

    it('should display error icon', () => {
        const { container } = render(<ErrorState />)
        const svg = container.querySelector('svg')
        expect(svg).toBeInTheDocument()
    })
})
