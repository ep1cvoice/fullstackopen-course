import { useState, useEffect, useRef } from 'react'
import { Container, createTheme, CssBaseline, ThemeProvider, Typography } from '@mui/material'
import { Routes, Route, useMatch, useNavigate } from 'react-router-dom'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import LoginForm from './components/LoginForm'
import Navigation from './components/Navigation'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

const theme = createTheme({
  palette: { background: { default: '#eef0f3' } },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        // covers the browser's autofill colour, which skips the icon
        input: {
          '&:-webkit-autofill': { WebkitBoxShadow: '0 0 0 100px #fff inset' }
        }
      }
    }
  }
})

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const timeoutRef = useRef(null)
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

  const showNotification = (message, severity = 'success') => {
    clearTimeout(timeoutRef.current)
    setNotification({ message, severity })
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
      showNotification('invalid credentials', 'error')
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

      setBlogs(blogs.concat(blog))
      showNotification(`a new blog ${blog.title} by ${blog.author} added`)
      navigate('/')
      return true
    } catch {
      showNotification('could not create blog', 'error')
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
      showNotification('could not like blog', 'error')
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
      navigate('/')
    } catch {
      showNotification('could not remove blog', 'error')
    }
  }

  const selectedBlog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navigation user={user} logout={logout} />
      <Container maxWidth="md">
        <Notification notification={notification} />

        <Routes>
          <Route path="/" element={
            <div>
              <Typography
                variant="h5"
                component="h2"
                sx={{ mt: 4, mb: 2, textTransform: 'uppercase' }}
              >
                blogs
              </Typography>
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
          <Route path="/create" element={user && <BlogForm createBlog={addBlog} />} />
          <Route path="/login" element={<LoginForm login={login} />} />
        </Routes>
      </Container>
    </ThemeProvider>
  )
}

export default App
