import type { HttpContext } from '@adonisjs/core/http'
import { Exception } from '@adonisjs/core/exceptions'
import User from '#models/user'
import hash from '@adonisjs/core/services/hash'
import jwt, { type SignOptions } from 'jsonwebtoken'
import env from '#start/env'
import { loginValidator } from '#validators/login'
import { registerValidator } from '#validators/register'

export default class AuthController {
  async login({ request, response }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)
    const user = await User.findBy('email', email)

    if (!user) {
      throw new Exception('Invalid credentials', {
        status: 401,
        code: 'E_INVALID_CREDENTIALS',
      })
    }
    const verified = await hash.verify(user.password, password)

    if (!verified) {
      throw new Exception('Invalid credentials', {
        status: 401,
        code: 'E_INVALID_CREDENTIALS',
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

    return response.ok({ success: true, token,})
  }

  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)

    const existingUser = await User.findBy('email', payload.email)

    if (existingUser) {
      throw new Exception('Email already exists', {
        status: 409,
        code: 'E_EMAIL_ALREADY_EXISTS',
      })
    }

    payload.password = await hash.make(payload.password)

    const user = await User.create(payload)

    return response.created({
      success: true,
      message: 'User registered successfully',
      data: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      },
    })
  }

  async me({ request, response }: HttpContext) {
    return response.ok({
      success: true,
      user: request.user,
    })
  }
}