import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import AddIcon from '@mui/icons-material/Add'
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'
import LoginIcon from '@mui/icons-material/Login'
import LogoutIcon from '@mui/icons-material/Logout'
import { NavLink } from 'react-router-dom'

const NavButton = props => (
  <Button
    component={NavLink}
    color="inherit"
    sx={{ flexShrink: 0, '&.active': { bgcolor: 'primary.dark' } }}
    {...props}
  />
)

const Navigation = ({ user, logout }) => (
  <AppBar
    component="nav"
    position="static"
    elevation={0}
  >
    <Toolbar
      sx={{
        gap: 1,
        '& .MuiSvgIcon-root': { display: { xs: 'none', sm: 'block' } }
      }}
    >
      <NavButton to="/" end startIcon={<ArticleOutlinedIcon />}>blogs</NavButton>
      {user && <NavButton to="/create" startIcon={<AddIcon />}>new blog</NavButton>}

      {user
        ? (
          <>
            <AccountCircleOutlinedIcon fontSize="small" sx={{ ml: 'auto' }} />
            <Typography variant="body2" noWrap sx={{ ml: { xs: 'auto', sm: 0 } }}>
              {user.name} is logged in
            </Typography>
            <Button
              color="inherit"
              startIcon={<LogoutIcon />}
              sx={{ flexShrink: 0 }}
              onClick={logout}
            >
              logout
            </Button>
          </>
        )
        : (
          <NavButton to="/login" startIcon={<LoginIcon />} style={{ marginLeft: 'auto' }}>
            login
          </NavButton>
        )}
    </Toolbar>
  </AppBar>
)

export default Navigation
