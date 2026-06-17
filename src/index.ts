import { Hono } from 'hono'
import {PrismaClient} from '@prisma/client/edge'
import { withAccelerate } from '@prisma/extension-accelerate'
import { env } from 'hono/adapter'
const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/v1/signin', async(c) => {
  
  const body = await c.req.json()

  const { DATABASE_URL } = env<{ DATABASE_URL: string }>(c)

  const prisma = new PrismaClient({
      datasourceUrl: DATABASE_URL,
  }).$extends(withAccelerate())

  const user = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      password: body.password
    }
  })
  
  return c.json({ userId: user.id })


})

// added middleware to check for Authorization header
app.use(async (c, next) => {
  if(c.req.header('Authorization')){
    console.log('Authorization header is present')
    await next()
  }else{
    return c.json({ error: 'Unauthorized' }, 401)
  }
  })



  app.get('/v1/profile', async(c) => {
    return c.json({ message: 'This is a protected route' })
  })


export default app
