export interface IErrorResponse {
  code: string
  message: string
  details: string | null
}

export class ApiError extends Error {
  code: string
  details: string | null

  constructor(errorResponse: IErrorResponse) {
    super(errorResponse.message)
    this.code = errorResponse.code
    this.details = errorResponse.details
  }
}
