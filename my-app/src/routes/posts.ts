import { Hono } from 'hono'
import pool from '../config/db'

const posts = new Hono()

// GET all posts
posts.get('/posts', async (c) => {
  try {
    const [rows] = await pool.query('SELECT * FROM posts')
    return c.json(rows)
  } catch (err) {
    return c.json({ error: err.message }, 500)
  }
})

// GET post by id
posts.get('/posts/:id', async (c) => {
  try {
    const id = c.req.param('id')
    const [rows] = await pool.query('SELECT * FROM posts WHERE post_id=?', [id])
    return c.json(rows)
  } catch (err) {
    return c.json({ error: err.message }, 500)
  }
})

// CREATE post
posts.post('/posts', async (c) => {
  try {
    const { title, description } = await c.req.json()
    if(!title) return c.json({ message: 'Title is required' }, 400)
    await pool.query('INSERT INTO posts(title,description) VALUES(?,?)', [title, description])
    return c.json({ message: 'Post created' })
  } catch (err) {
    return c.json({ error: err.message }, 500)
  }
})

// UPDATE post status
posts.patch('/posts/:id', async (c) => {
  try {
    const id = c.req.param('id')
    const { status } = await c.req.json()
    await pool.query('UPDATE posts SET status=? WHERE post_id=?', [status, id])
    return c.json({ message: 'Post updated' })
  } catch (err) {
    return c.json({ error: err.message }, 500)
  }
})

// DELETE post
posts.delete('/posts/:id', async (c) => {
  try {
    const id = c.req.param('id')
    await pool.query('DELETE FROM posts WHERE post_id=?', [id])
    return c.json({ message: 'Post deleted' })
  } catch (err) {
    return c.json({ error: err.message }, 500)
  }
})

export default posts
