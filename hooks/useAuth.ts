"use client"

import { useState, useEffect } from "react"
import type { User, Merchant } from "@/lib/supabase"

interface AuthState {
  user: User | Merchant | null
  userType: "customer" | "merchant" | null
  isLoading: boolean
  isAuthenticated: boolean
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    userType: null,
    isLoading: true,
    isAuthenticated: false,
  })

  useEffect(() => {
    // Verificar se há dados de usuário no localStorage
    const userData = localStorage.getItem("user_data")
    const userType = localStorage.getItem("user_type") as "customer" | "merchant" | null

    if (userData && userType) {
      try {
        const parsedUser = JSON.parse(userData)
        setAuthState({
          user: parsedUser,
          userType,
          isLoading: false,
          isAuthenticated: true,
        })
      } catch (error) {
        console.error("Erro ao parsear dados do usuário:", error)
        localStorage.removeItem("user_data")
        localStorage.removeItem("user_type")
        setAuthState({
          user: null,
          userType: null,
          isLoading: false,
          isAuthenticated: false,
        })
      }
    } else {
      setAuthState({
        user: null,
        userType: null,
        isLoading: false,
        isAuthenticated: false,
      })
    }
  }, [])

  const logout = () => {
    localStorage.removeItem("user_data")
    localStorage.removeItem("user_type")
    setAuthState({
      user: null,
      userType: null,
      isLoading: false,
      isAuthenticated: false,
    })
  }

  const login = (user: User | Merchant, type: "customer" | "merchant") => {
    localStorage.setItem("user_data", JSON.stringify(user))
    localStorage.setItem("user_type", type)
    setAuthState({
      user,
      userType: type,
      isLoading: false,
      isAuthenticated: true,
    })
  }

  return {
    ...authState,
    logout,
    login,
  }
}
