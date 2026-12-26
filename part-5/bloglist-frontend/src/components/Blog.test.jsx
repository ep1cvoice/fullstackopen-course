import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import Blog from './Blog'

const blog = {
  id: '1',
  title: 'Go To Statement Considered Harmful',
  author: 'Edsger W. Dijkstra',
  url: 'https://example.com/goto',
  likes: 5,
  user: { id: '1', username: 'test1', name: 'Test' }
}

test('renders title and author, but not url or likes by default', () => {
  render(<Blog blog={blog} />)

  expect(screen.getByText(/Go To Statement Considered Harmful/)).toBeVisible()
  expect(screen.getByText(/Edsger W. Dijkstra/)).toBeVisible()

  expect(screen.queryByText(blog.url)).not.toBeInTheDocument()
  expect(screen.queryByText(/likes/)).not.toBeInTheDocument()
})
