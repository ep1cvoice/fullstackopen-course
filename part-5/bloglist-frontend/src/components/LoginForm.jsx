import { useState } from 'react'
import { Button, InputAdornment, Paper, Stack, TextField, Typography } from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import LoginIcon from '@mui/icons-material/Login'
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined'

const withIcon = icon => ({
  input: {
    startAdornment: <InputAdornment position="start">{icon}</InputAdornment>
  }
})

const LoginForm = ({ login }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = event => {
    event.preventDefault()
    login({ username, password })
  }

  return (
    <Paper variant="outlined" sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 3 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 3 }} style={{ textTransform: "uppercase" }}>
        log in
      </Typography>
      <Stack component="form" spacing={2} onSubmit={handleSubmit}>
        <TextField
          label="username"
          slotProps={withIcon(<PersonOutlinedIcon />)}
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
        <TextField
          label="password"
          slotProps={withIcon(<LockOutlinedIcon />)}
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
        <Button type="submit" variant="contained" size="large" startIcon={<LoginIcon />}>
          login
        </Button>
      </Stack>
    </Paper>
  )
}

export default LoginForm
