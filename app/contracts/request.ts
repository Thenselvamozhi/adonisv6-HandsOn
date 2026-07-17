import 'adonisjs/core/http'

declare module '@adonisjs/core/http' {
  interface Request {
    user?: {
      id: number
      email: string
      fullName: string
    }
  }
}