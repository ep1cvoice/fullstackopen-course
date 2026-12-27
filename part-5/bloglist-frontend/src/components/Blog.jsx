import { useState } from 'react'

const Blog = ({ blog, likeBlog, removeBlog, isOwner }) => {
  const [visible, setVisible] = useState(false)

  const blogStyle = {
    padding: 8,
    border: '1px solid',
    marginBottom: 8
  }

  return (
    <div className="blog" style={blogStyle}>
      <div>
        {blog.title} {blog.author}{' '}
        <button type="button" onClick={() => setVisible(!visible)}>
          {visible ? 'hide' : 'view'}
        </button>
      </div>
      {visible && (
        <div>
          <div><a href={blog.url}>{blog.url}</a></div>
          <div>
            likes {blog.likes}{' '}
            {likeBlog && (
              <button type="button" onClick={() => likeBlog(blog)}>like</button>
            )}
          </div>
          <div>{blog.user?.name}</div>
          {isOwner && (
            <button type="button" onClick={() => removeBlog(blog)}>remove</button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog
