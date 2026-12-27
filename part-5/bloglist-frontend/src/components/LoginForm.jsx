import { useState } from 'react'
import { Button, Paper, Stack, TextField, Typography } from '@mui/material'

const LoginForm = ({ login }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = event => {
    event.preventDefault()
    login({ username, password })
  }

  return (
    <Paper variant="outlined" sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 3 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
        Log in 
      </Typography>
      <Stack component="form" spacing={2} onSubmit={handleSubmit}>
        <TextField
          label="username"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
        <TextField
          label="password"
          type="password"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
        <Button type="submit" variant="contained" size="large">
          login
        </Button>
      </Stack>
    </Paper>
  )
}

export default LoginForm
