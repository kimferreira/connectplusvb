"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { addToFavorites, removeFromFavorites, checkIsFavorite } from "@/lib/supabase"

interface FavoriteButtonProps {
  merchantId: string
  className?: string
  size?: "sm" | "default" | "lg"
}

export function FavoriteButton({ merchantId, className = "", size = "default" }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    // Verificar se usuário está logado
    const userData = localStorage.getItem("user_data")
    if (userData) {
      const user = JSON.parse(userData)
      setUserId(user.id)
      checkFavoriteStatus(user.id)
    }
  }, [merchantId])

  const checkFavoriteStatus = async (userId: string) => {
    const result = await checkIsFavorite(userId, merchantId)
    if (result.success) {
      setIsFavorite(result.isFavorite)
    }
  }

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault() // Prevenir navegação se estiver dentro de um link
    e.stopPropagation()

    if (!userId) {
      // Redirecionar para login se não estiver logado
      window.location.href = "/auth/login"
      return
    }

    setIsLoading(true)

    try {
      if (isFavorite) {
        const result = await removeFromFavorites(userId, merchantId)
        if (result.success) {
          setIsFavorite(false)
        }
      } else {
        const result = await addToFavorites(userId, merchantId)
        if (result.success) {
          setIsFavorite(true)
        }
      }
    } catch (error) {
      console.error("Erro ao alterar favorito:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!userId) {
    return null // Não mostrar botão se usuário não estiver logado
  }

  return (
    <Button
      variant="ghost"
      size={size}
      className={`p-2 ${isFavorite ? "text-red-500 hover:text-red-600" : "text-gray-400 hover:text-red-500"} ${className}`}
      onClick={handleToggleFavorite}
      disabled={isLoading}
      aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
    >
      <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""} ${isLoading ? "animate-pulse" : ""}`} />
    </Button>
  )
}
