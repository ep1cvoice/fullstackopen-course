import { Box, List, ListItemButton, Paper, Stack, Typography } from '@mui/material'
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined'
import { Link } from 'react-router-dom'

const BlogList = ({ blogs }) => {
  const blogsByLikes = [...blogs].sort((a, b) => b.likes - a.likes)

  if (blogsByLikes.length === 0) {
    return null
  }

  return (
    <Paper variant="outlined">
      <List disablePadding>
        {blogsByLikes.map((blog, index) =>
          <ListItemButton
            key={blog.id}
            component={Link}
            to={`/blogs/${blog.id}`}
            divider={index < blogsByLikes.length - 1}
            sx={{ gap: 2, px: 3, py: 1.5 }}
          >
            <Box sx={{ flexGrow: 1, minWidth: 0, overflowWrap: 'anywhere' }}>
              <Typography component="span" sx={{ display: 'block' }}>{blog.title}</Typography>
              {' '}
              <Typography component="span" variant="body2" color="textSecondary">
                {blog.author}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'text.secondary' }}>
              <ThumbUpOutlinedIcon fontSize="small" titleAccess="likes" />
              <span>{blog.likes}</span>
            </Stack>
          </ListItemButton>
        )}
      </List>
    </Paper>
  )
}

export default BlogList
