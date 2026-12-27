import { useState, useEffect, useRef } from 'react'
import { Routes, Route, useMatch, useNavigate } from 'react-router-dom'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import LoginForm from './components/LoginForm'
import Navigation from './components/Navigation'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const timeoutRef = useRef(null)
  const blogFormRef = useRef(null)
  const navigate = useNavigate()
  const match = useMatch('/blogs/:id')

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const showNotification = message => {
    clearTimeout(timeoutRef.current)
    setNotification(message)
    timeoutRef.current = setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const login = async credentials => {
    try {
      const user = await loginService.login(credentials)

      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      navigate('/')
    } catch {
      showNotification('invalid credentials')
    }
  }

  const logout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    navigate('/')
  }

  const addBlog = async newBlog => {
    try {
      const blog = await blogService.create(newBlog)

      blogFormRef.current.toggleVisibility()
      setBlogs(blogs.concat(blog))
      showNotification(`a new blog ${blog.title} by ${blog.author} added`)
      return true
    } catch {
      showNotification('could not create blog')
      return false
    }
  }

  const likeBlog = async blog => {
    try {
      const updatedBlog = await blogService.update(blog.id, {
        title: blog.title,
        author: blog.author,
        url: blog.url,
        likes: blog.likes + 1,
        user: blog.user?.id
      })

      setBlogs(blogs => blogs.map(b => b.id === updatedBlog.id ? updatedBlog : b))
    } catch {
      showNotification('could not like blog')
    }
  }

  const removeBlog = async blog => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      return
    }

    try {
      await blogService.remove(blog.id)

      setBlogs(blogs => blogs.filter(b => b.id !== blog.id))
      showNotification(`blog ${blog.title} removed`)
    } catch {
      showNotification('could not remove blog')
    }
  }

  const selectedBlog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  return (
    <div>
      <Navigation user={user} logout={logout} />
      <Notification message={notification} />

      <Routes>
        <Route path="/" element={
          <div>
            <h2>blogs</h2>
            {user && (
              <Togglable buttonLabel="create new blog" ref={blogFormRef}>
                <BlogForm createBlog={addBlog} />
              </Togglable>
            )}
            <BlogList blogs={blogs} />
          </div>
        } />
        <Route path="/blogs/:id" element={
          selectedBlog && (
            <Blog
              blog={selectedBlog}
              likeBlog={user ? likeBlog : null}
              removeBlog={removeBlog}
              isOwner={user !== null && selectedBlog.user?.username === user.username}
            />
          )
        } />
        <Route path="/login" element={<LoginForm login={login} />} />
      </Routes>
    </div>
  )
}

export default App
