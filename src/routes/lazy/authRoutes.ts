export async function loginRouteLazy() {
  const { LoginPage } = await import("@/pages/LoginPage")
  return { Component: LoginPage }
}

export async function registerRouteLazy() {
  const { RegisterPage } = await import("@/pages/RegisterPage")
  return { Component: RegisterPage }
}

export async function notFoundRouteLazy() {
  const { NotFound } = await import("@/pages/NotFound")
  return { Component: NotFound }
}
