import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import jwt, { type SignOptions } from 'jsonwebtoken'
import env from '#start/env'

export default class AuthController {
  async login({ request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])

    const user = await User.findBy('email', email)

    if (!user) {
      return response.unauthorized({
        success: false,
        message: 'Invalid credentials',
      })
    }

    const verified = await hash.verify(user.password, password)

    if (!verified) {
      return response.unauthorized({
        success: false,
        message: 'Invalid credentials',
      })
    }

    const token = jwt.sign(
    {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
    },
    env.get('JWT_SECRET'),
    {
        expiresIn: env.get('JWT_EXPIRES_IN') as SignOptions['expiresIn'],
    }
    )

    return response.ok({
      success: true,
      token,
    })
  }

  async me({ request, response }: HttpContext) {
    return response.ok({
      success: true,
      user: request.user,
    })
  }
}