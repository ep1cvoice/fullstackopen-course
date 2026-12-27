import { Link } from 'react-router-dom'

const BlogList = ({ blogs }) => {
  const blogsByLikes = [...blogs].sort((a, b) => b.likes - a.likes)

  const blogStyle = {
    padding: 8,
    border: '1px solid',
    marginBottom: 8
  }

  return (
    <div>
      {blogsByLikes.map(blog =>
        <div key={blog.id} className="blog" style={blogStyle}>
          <Link to={`/blogs/${blog.id}`}>{blog.title} {blog.author}</Link>
        </div>
      )}
    </div>
  )
}

export default BlogList
