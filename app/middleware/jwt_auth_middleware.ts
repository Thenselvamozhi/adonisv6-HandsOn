import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import jwt from 'jsonwebtoken'
import env from '#start/env'

export default class JwtAuthMiddleware {
  async handle({ request, response }: HttpContext, next: NextFn) {
    const header = request.header('authorization')

    if (!header) {
      return response.unauthorized({
        message: 'Token missing',
      })
    }

    const token = header.replace('Bearer ', '')

    try {
      const payload = jwt.verify(token, env.get('JWT_SECRET')) as {
        id: number
        email: string
        fullName: string
      }

      request.user = payload

      await next()
    } catch {
      return response.unauthorized({
        message: 'Invalid or expired token',
      })
    }
  }
}