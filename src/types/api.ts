export interface IErrorResponse {
  code: string
  message: string
  details: string | null
}

export class ApiError extends Error {
  code: string
  details: string
  constructor({ message, code, details }: { message: string; code?: string; details?: string }) {
    super(message)
    this.code = code || 'ERROR'
    this.details = details || ''
  }
}
