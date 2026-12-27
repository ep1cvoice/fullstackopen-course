import { useState } from 'react'
import { Button, InputAdornment, Paper, Stack, TextField, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import LinkIcon from '@mui/icons-material/Link'
import TitleIcon from '@mui/icons-material/Title'

const withIcon = icon => ({
  input: {
    startAdornment: <InputAdornment position="start">{icon}</InputAdornment>
  }
})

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
      <Typography variant="h5" component="h2" sx={{ mb: 3 }} style={{ textTransform: "uppercase" }}>
        create new blog
      </Typography>
      <Stack component="form" spacing={2} onSubmit={handleSubmit}>
        <TextField
          label="title:"
          slotProps={withIcon(<TitleIcon />)}
          value={title}
          onChange={({ target }) => setTitle(target.value)}
        />
        <TextField
          label="author:"
          slotProps={withIcon(<EditOutlinedIcon />)}
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
        />
        <TextField
          label="url:"
          slotProps={withIcon(<LinkIcon />)}
          value={url}
          onChange={({ target }) => setUrl(target.value)}
        />
        <Button type="submit" variant="contained" size="large" startIcon={<AddIcon />}>
          create
        </Button>
      </Stack>
    </Paper>
  )
}

export default BlogForm
