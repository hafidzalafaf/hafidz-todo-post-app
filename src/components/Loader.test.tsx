import React from 'react'
import { render } from '@testing-library/react'
import { Loader } from '@/src/components/Loader'

describe('Loader Component', () => {
    it('should render spinner with animation', () => {
        const { container } = render(<Loader />)
        const spinner = container.querySelector('.animate-spin')
        expect(spinner).toBeInTheDocument()
    })

    it('should have correct styling', () => {
        const { container } = render(<Loader />)
        const wrapper = container.firstChild
        expect(wrapper).toHaveClass('flex', 'justify-center', 'items-center')
    })
})
