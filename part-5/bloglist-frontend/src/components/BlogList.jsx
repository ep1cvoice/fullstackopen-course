import Blog from './Blog'

const BlogList = ({ blogs, user, likeBlog, removeBlog }) => {
  const blogsByLikes = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      {blogsByLikes.map(blog =>
        <Blog
          key={blog.id}
          blog={blog}
          likeBlog={user ? likeBlog : null}
          removeBlog={removeBlog}
          isOwner={user !== null && blog.user?.username === user.username}
        />
      )}
    </div>
  )
}

export default BlogList
