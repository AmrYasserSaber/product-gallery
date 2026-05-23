import { createBrowserRouter } from "react-router-dom"

import { MainLayout } from "@/components/layout/MainLayout"
import {
  loginRouteLazy,
  notFoundRouteLazy,
  registerRouteLazy,
} from "@/routes/lazy/authRoutes"
import { cartRouteLazy } from "@/routes/lazy/cartRoute"
import { homeRouteLazy } from "@/routes/lazy/homeRoute"
import { productRouteLazy } from "@/routes/lazy/productRoute"

export const router = createBrowserRouter([
  {
    path: "/login",
    lazy: loginRouteLazy,
  },
  {
    path: "/register",
    lazy: registerRouteLazy,
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        lazy: homeRouteLazy,
      },
      {
        path: "product/:id",
        lazy: productRouteLazy,
      },
      {
        path: "cart",
        lazy: cartRouteLazy,
      },
      {
        path: "*",
        lazy: notFoundRouteLazy,
      },
    ],
  },
])
