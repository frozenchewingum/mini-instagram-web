import axios from 'axios'
import type { IErrorResponse } from '@/types/api'
import { ApiError } from '@/types/api'

export const api = axios.create({
  baseURL: '/api',
  headers: {
    Accept: 'application/json',
    'x-api-key': import.meta.env.VITE_API_KEY,
  },
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    let message = 'Something went wrong'
    let code = 'ERROR'
    let details = ''
    console.log(error.response)
    if (error.response?.data) {
      const data = error.response.data.error as IErrorResponse
      message = data.message || message
      code = data.code || code
      details = data.details || details
    } else if (error.message) {
      message = error.message
    }

    return Promise.reject(new ApiError({ message, code, details }))
  },
)
