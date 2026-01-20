import React from 'react'
import { render, screen } from '@testing-library/react'
import { EmptyState } from '@/src/components/EmptyState'

describe('EmptyState Component', () => {
    it('should render with default message', () => {
        render(<EmptyState />)
        expect(screen.getByText('No items found')).toBeInTheDocument()
    })

    it('should render with custom message', () => {
        const customMessage = 'No todos available'
        render(<EmptyState message={customMessage} />)
        expect(screen.getByText(customMessage)).toBeInTheDocument()
    })

    it('should render icon', () => {
        const { container } = render(<EmptyState icon="inbox" />)
        const svg = container.querySelector('svg')
        expect(svg).toBeInTheDocument()
    })

    it('should have centered layout with message styling', () => {
        render(<EmptyState message="Test message" />)
        const message = screen.getByText('Test message')
        expect(message).toHaveClass('text-gray-600')
    })
})
