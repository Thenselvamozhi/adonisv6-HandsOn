import '@adonisjs/core/http'

declare module '@adonisjs/core/http' {
  interface HttpRequest {
    user?: {
      id: number
      email: string
      fullName: string
    }
  }
}