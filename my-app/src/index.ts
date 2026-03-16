import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import posts from './routes/posts'

const app = new Hono()

// Home route
app.get('/', (c) => c.text('Hello Hono!'))

// Posts CRUD routes
app.route('/', posts)

serve({
  fetch: app.fetch,
  port: 3000
})

console.log('Server running on http://localhost:3000')
