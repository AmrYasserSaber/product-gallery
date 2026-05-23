import { redirect } from "react-router-dom"

import { getAuthToken } from "@/lib/auth"

export function protectedLoader() {
  const token = getAuthToken()
  if (!token) {
    throw redirect("/login")
  }
  return null
}
