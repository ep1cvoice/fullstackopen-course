import { useState } from 'react'
import { Button, Paper, Stack, TextField, Typography } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async event => {
    event.preventDefault()

    const created = await createBlog({ title, author, url })

    if (created) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  return (
    <Paper variant="outlined" sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 3 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
        create new
      </Typography>
      <Stack component="form" spacing={2} onSubmit={handleSubmit}>
        <TextField
          label="title:"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
        />
        <TextField
          label="author:"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
        />
        <TextField
          label="url:"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
        />
        <Button type="submit" variant="contained" size="large">
          create
        </Button>
      </Stack>
    </Paper>
  )
}

export default BlogForm
