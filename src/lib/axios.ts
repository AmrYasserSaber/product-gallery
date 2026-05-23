import axios from "axios"

import { getAuthToken } from "@/lib/auth"

declare module "axios" {
  export interface AxiosRequestConfig {
    /** When true, attaches Authorization: Bearer <token> from localStorage. */
    authenticated?: boolean
  }
}

export const api = axios.create({
  baseURL: "https://dummyjson.com",
})

api.interceptors.request.use(
  (config) => {
    if (config.authenticated) {
      const token = getAuthToken()
      if (token) {
        config.headers.set("Authorization", `Bearer ${token}`)
      }
    }
    return config
  },
  (error) => Promise.reject(error),
)
