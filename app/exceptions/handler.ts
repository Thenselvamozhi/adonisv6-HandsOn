import app from '@adonisjs/core/services/app'
import { type HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import { errors as vineErrors } from '@vinejs/vine'
import { errors as lucidErrors } from '@adonisjs/lucid'
import jwt from 'jsonwebtoken'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: unknown, ctx: HttpContext) {
    const { response } = ctx
    const err = error as {
      code?: string
      messages?: unknown
    }

    if (err.code === 'E_ROW_NOT_FOUND') {
      return response.status(404).send({
        success: false,
        message: 'Resource not found',
      })
    }

    if (err.code === 'E_VALIDATION_ERROR') {
      return response.status(422).send({
        success: false,
        message: 'Validation failed',
        errors: err.messages,
      })
    }

    if (error instanceof vineErrors.E_VALIDATION_ERROR) {
      return response.status(422).send({
        success: false,
        message: 'Validation failed',
        errors: error.messages,
      })
    }

    if (error instanceof lucidErrors.E_ROW_NOT_FOUND) {
      return response.status(404).send({
        success: false,
        message: 'Resource not found',
      })
    }

    if (err.code === 'E_INVALID_CREDENTIALS') {
      return response.status(401).send({
        success: false,
        message: err.messages,
      })
    }

    if (err.code === 'E_EMAIL_ALREADY_EXISTS') {
      return response.status(409).send({
        success: false,
        message: err.messages,
      })
    }

    if (error instanceof jwt.TokenExpiredError) {
      return response.status(401).send({
        success: false,
        message: 'Token expired',
      })
    }

    if (error instanceof jwt.JsonWebTokenError) {
      return response.status(401).send({
        success: false,
        message: 'Invalid token',
      })
    }

    return super.handle(error, ctx)
  }

  /**
   * The method is used to report error to the logging service or
   * the a third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
