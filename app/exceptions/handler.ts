import app from '@adonisjs/core/services/app'
import { type HttpContext, ExceptionHandler } from '@adonisjs/core/http'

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
    const err = error as {
      code?: string
      messages?: unknown
    }

    if (err.code === 'E_ROW_NOT_FOUND') {
      return ctx.response.status(404).send({
        success: false,
        message: 'Resource not found',
      })
    }

    if (err.code === 'E_VALIDATION_ERROR') {
      return ctx.response.status(422).send({
        success: false,
        message: 'Validation failed',
        errors: err.messages,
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
