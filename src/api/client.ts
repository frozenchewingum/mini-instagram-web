import axios, { AxiosError } from 'axios'
import type { IErrorResponse } from '@/types/api'
import { ApiError } from '@/types/api'

export const api = axios.create({
  baseURL: 'https://mini-instagram-api.mistcloud.workers.dev/api',
  headers: {
    Accept: 'application/json',
    'x-api-key': 'ivapikey123',
  },
})

api.interceptors.response.use(
  (res) => res,
  (error: AxiosError<IErrorResponse>) => {
    return Promise.reject(
      new ApiError({
        message: error.response?.data.message || 'Something went wrong',
        code: error.response?.data.code || 'NO_CODE',
        details: error.response?.data.details || '',
      }),
    )
  },
)
