import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CreateTaskModal } from '../app/CreateTaskModal'

describe('CreateTaskModal', () => {
  it('renders the form fields', () => {
    render(<CreateTaskModal onSubmit={vi.fn()} onCancel={vi.fn()} />)

    expect(screen.getByPlaceholderText('Enter task title')).toBeDefined()
    expect(screen.getByPlaceholderText('Enter task description (optional)')).toBeDefined()
    expect(screen.getByRole('heading', { name: 'Create New Task' })).toBeDefined()
  })

  it('calls onCancel when the Cancel button is clicked', async () => {
    const onCancel = vi.fn()
    render(<CreateTaskModal onSubmit={vi.fn()} onCancel={onCancel} />)

    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(onCancel).toHaveBeenCalledOnce()
  })

  it('calls onSubmit with form data when submitted', async () => {
    const onSubmit = vi.fn()
    const { container } = render(<CreateTaskModal onSubmit={onSubmit} onCancel={vi.fn()} />)

    await userEvent.type(screen.getByPlaceholderText('Enter task title'), 'New task')
    await userEvent.type(
      screen.getByPlaceholderText('Enter task description (optional)'),
      'A description'
    )

    const dateInput = container.querySelector('input[type="datetime-local"]') as HTMLInputElement
    fireEvent.change(dateInput, { target: { value: '2026-05-01T10:00' } })

    await userEvent.click(screen.getByRole('button', { name: 'Create Task' }))

    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'New task',
        description: 'A description',
        status: 'IN_PROGRESS',
        dueDateTime: '2026-05-01T10:00',
      })
    )
  })

  it('defaults status to IN_PROGRESS', () => {
    render(<CreateTaskModal onSubmit={vi.fn()} onCancel={vi.fn()} />)

    const statusSelect = screen.getAllByRole('combobox')[0] as HTMLSelectElement
    expect(statusSelect.value).toBe('IN_PROGRESS')
  })
})
