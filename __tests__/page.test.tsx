import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskManager from '../app/page'
import { Task } from '../app/types'

const mockTasks: Task[] = [
  { id: 1, title: 'Fix bug', description: 'Desc', status: 'IN_PROGRESS', dueDateTime: '2026-05-01T12:00:00.000Z' },
]

const fetchOk = (body: unknown) =>
  Promise.resolve({ ok: true, json: async () => body })

const fetchFail = () =>
  Promise.resolve({ ok: false, status: 500 })

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('TaskManager', () => {
  it('shows an error message when the network request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')))

    render(<TaskManager />)

    expect(await screen.findByText(/failed to load tasks/i)).toBeDefined()
  })

  it('shows an error message when the backend returns a non-OK response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 502 }))

    render(<TaskManager />)

    expect(await screen.findByText(/failed to load tasks/i)).toBeDefined()
  })

  it('shows an error message when task creation fails', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockImplementationOnce(() => fetchOk(mockTasks))
      .mockImplementationOnce(() => fetchFail()),
    )

    render(<TaskManager />)
    await userEvent.click(await screen.findByRole('button', { name: 'Create Task' }))
    fireEvent.submit(document.querySelector('form')!)

    expect(await screen.findByText(/failed to create task/i)).toBeDefined()
  })

  it('shows an error message when a status update fails', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockImplementationOnce(() => fetchOk(mockTasks))
      .mockImplementationOnce(() => fetchFail()),
    )

    render(<TaskManager />)
    await userEvent.selectOptions(await screen.findByRole('combobox'), 'COMPLETED')

    expect(await screen.findByText(/failed to update task status/i)).toBeDefined()
  })

  it('shows an error message when a delete fails', async () => {
    vi.stubGlobal('confirm', vi.fn().mockReturnValue(true))
    vi.stubGlobal('fetch', vi.fn()
      .mockImplementationOnce(() => fetchOk(mockTasks))
      .mockImplementationOnce(() => fetchFail()),
    )

    render(<TaskManager />)
    await userEvent.click(await screen.findByTitle('Delete task'))

    expect(await screen.findByText(/failed to delete task/i)).toBeDefined()
  })

  it('keeps the task list visible when a background refresh fails after a successful delete', async () => {
    vi.stubGlobal('confirm', vi.fn().mockReturnValue(true))
    vi.stubGlobal('fetch', vi.fn()
      .mockImplementationOnce(() => fetchOk(mockTasks)) // initial load
      .mockImplementationOnce(() => fetchOk([])) // delete succeeds
      .mockImplementationOnce(() => fetchFail()), // background refresh fails
    )

    render(<TaskManager />)
    await userEvent.click(await screen.findByTitle('Delete task'))

    // Should not show the full-page load error
    await new Promise((r) => setTimeout(r, 50))
    expect(screen.queryByText(/failed to load tasks/i)).toBeNull()
  })
})
