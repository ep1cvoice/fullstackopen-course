import { Button, Divider, Link, Paper, Stack, Typography } from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import LinkIcon from '@mui/icons-material/Link'
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined'

const Blog = ({ blog, likeBlog, removeBlog, isOwner }) => (
  <Paper variant="outlined" sx={{ mt: 4, p: 3 }}>
    <Typography variant="h5" component="h2">
      {blog.title}
    </Typography>
    <Typography color="textSecondary">{blog.author}</Typography>

    <Stack direction="row" spacing={1} sx={{ my: 3, alignItems: 'center' }}>
      <LinkIcon color="action" />
      <Link href={blog.url} sx={{ overflowWrap: 'anywhere' }}>{blog.url}</Link>
    </Stack>

    {blog.user && (
      <Typography variant="body2" color="textSecondary">
        added by {blog.user.name}
      </Typography>
    )}

    <Divider sx={{ my: 2 }} />

    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Typography>likes {blog.likes}</Typography>
      {likeBlog && (
        <Button
          variant="outlined"
          startIcon={<ThumbUpOutlinedIcon />}
          onClick={() => likeBlog(blog)}
        >
          like
        </Button>
      )}
      {isOwner && (
        <Button
          color="error"
          startIcon={<DeleteOutlinedIcon />}
          style={{ marginLeft: 'auto' }}
          onClick={() => removeBlog(blog)}
        >
          remove
        </Button>
      )}
    </Stack>
  </Paper>
)

export default Blog
