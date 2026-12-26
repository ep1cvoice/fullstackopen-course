import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import BlogForm from './BlogForm'

test('calls createBlog with the right details when a new blog created', async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()
  render(<BlogForm createBlog={createBlog} />)

  await user.type(screen.getByLabelText('title:'), 'Testing forms')
  await user.type(screen.getByLabelText('author:'), 'Test Author')
  await user.type(screen.getByLabelText('url:'), 'https://example.com/forms')
  await user.click(screen.getByRole('button', { name: 'create' }))

  expect(createBlog).toHaveBeenCalledTimes(1)
  expect(createBlog).toHaveBeenCalledWith({
    title: 'Testing forms',
    author: 'Test Author',
    url: 'https://example.com/forms'
  })
})
