import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import Blog from './Blog'

const blog = {
  id: '1',
  title: 'Go To Statement Considered Harmful',
  author: 'Edsger W. Dijkstra',
  url: 'https://example.com/goto',
  likes: 5,
  user: { id: '1', username: 'test1', name: 'Test' }
}

test('shows blog info and likes but no buttons to a logged out user', () => {
  render(<Blog blog={blog} likeBlog={null} isOwner={false} />)

  expect(screen.getByText(/Go To Statement Considered Harmful/)).toBeVisible()
  expect(screen.getByText(/Edsger W. Dijkstra/)).toBeVisible()
  expect(screen.getByText(blog.url)).toBeVisible()
  expect(screen.getByText(/likes 5/)).toBeVisible()

  expect(screen.queryByRole('button')).not.toBeInTheDocument()
})

test('shows only the like button to a logged in user who is not the creator', () => {
  render(<Blog blog={blog} likeBlog={vi.fn()} isOwner={false} />)

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.queryByRole('button', { name: 'remove' })).not.toBeInTheDocument()
})

test('shows also the remove button to the creator', () => {
  render(<Blog blog={blog} likeBlog={vi.fn()} isOwner={true} />)

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'remove' })).toBeVisible()
})

test('clicking the like button twice calls the event handler twice', async () => {
  const likeBlog = vi.fn()
  const user = userEvent.setup()
  render(<Blog blog={blog} likeBlog={likeBlog} />)

  const likeButton = screen.getByRole('button', { name: 'like' })
  await user.click(likeButton)
  await user.click(likeButton)

  expect(likeBlog).toHaveBeenCalledTimes(2)
})
