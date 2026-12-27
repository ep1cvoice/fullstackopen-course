const Blog = ({ blog, likeBlog, removeBlog, isOwner }) => (
  <div>
    <h2>{blog.title} {blog.author}</h2>
    <div><a href={blog.url}>{blog.url}</a></div>
    <div>
      likes {blog.likes}{' '}
      {likeBlog && (
        <button type="button" onClick={() => likeBlog(blog)}>like</button>
      )}
    </div>
    {blog.user && <div>added by {blog.user.name}</div>}
    {isOwner && (
      <button type="button" onClick={() => removeBlog(blog)}>remove</button>
    )}
  </div>
)

export default Blog
