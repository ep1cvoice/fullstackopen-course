import { Link } from 'react-router-dom'

const Navigation = ({ user, logout }) => {
  const itemStyle = { marginRight: 8 }

  return (
    <nav>
      <Link style={itemStyle} to="/">blogs</Link>
      {user
        ? (
          <>
            <Link style={itemStyle} to="/create">new blog</Link>
            <span style={itemStyle}>{user.name} is logged in</span>
            <button type="button" onClick={logout}>logout</button>
          </>
        )
        : <Link to="/login">login</Link>}
    </nav>
  )
}

export default Navigation
