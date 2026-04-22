import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskCard } from '../app/TaskCard'
import { Task } from '../app/types'

const task: Task = {
  id: 1,
  title: 'Fix bug',
  description: 'Investigate and fix the login bug',
  status: 'IN_PROGRESS',
  dueDateTime: '2026-05-01T12:00:00.000Z',
}

describe('TaskCard', () => {
  it('renders the task title and description', () => {
    render(<TaskCard task={task} onDelete={vi.fn()} onStatusChange={vi.fn()} />)

    expect(screen.getByText('Fix bug')).toBeDefined()
    expect(screen.getByText('Investigate and fix the login bug')).toBeDefined()
  })

  it('renders the due date', () => {
    render(<TaskCard task={task} onDelete={vi.fn()} onStatusChange={vi.fn()} />)

    expect(screen.getByText(/due:/i)).toBeDefined()
  })

  it('shows the current status in the select', () => {
    render(<TaskCard task={task} onDelete={vi.fn()} onStatusChange={vi.fn()} />)

    const select = screen.getByRole('combobox') as HTMLSelectElement
    expect(select.value).toBe('IN_PROGRESS')
  })

  it('calls onDelete with the task id when delete button is clicked', async () => {
    const onDelete = vi.fn()
    render(<TaskCard task={task} onDelete={onDelete} onStatusChange={vi.fn()} />)

    await userEvent.click(screen.getByTitle('Delete task'))

    expect(onDelete).toHaveBeenCalledOnce()
    expect(onDelete).toHaveBeenCalledWith(task.id)
  })

  it('calls onStatusChange when the status select changes', async () => {
    const onStatusChange = vi.fn()
    render(<TaskCard task={task} onDelete={vi.fn()} onStatusChange={onStatusChange} />)

    await userEvent.selectOptions(screen.getByRole('combobox'), 'COMPLETED')

    expect(onStatusChange).toHaveBeenCalledOnce()
    expect(onStatusChange).toHaveBeenCalledWith(task.id, 'COMPLETED')
  })
})
