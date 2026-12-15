import Fastify from 'fastify'
import fastifyStatic from '@fastify/static'
import path from 'node:path'

const fastify = Fastify({
  logger: true
})

fastify.register(fastifyStatic, {
  root: path.join(import.meta.dirname, 'public'),
})

fastify.get('/', function (request, reply) {
  reply.sendFile('index.html')
})

fastify.listen({ port: 3000 }, function (err, address) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})