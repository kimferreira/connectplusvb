"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Heart, MapPin, Clock, Phone, Home, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { getUserFavorites, removeFromFavorites, incrementMerchantClick } from "@/lib/supabase"

interface FavoriteStore {
  id: string
  merchant_id: string
  merchants: {
    id: string
    store_name: string
    category: string
    street: string
    number: string
    neighborhood: string
    city: string
    phone: string
    plan: string
    logo_url: string
    status: string
  }
}

const getPlanBadge = (plan: string) => {
  switch (plan) {
    case "gold":
      return <Badge className="bg-yellow-500 text-white text-xs">🥇 Ouro</Badge>
    case "silver":
      return <Badge className="bg-gray-400 text-white text-xs">🥈 Prata</Badge>
    default:
      return <Badge className="bg-green-600 text-white text-xs">🥉 Básico</Badge>
  }
}

const getPlanBorder = (plan: string) => {
  switch (plan) {
    case "gold":
      return "border-yellow-500 border-2"
    case "silver":
      return "border-gray-400 border-2"
    default:
      return "border-green-200"
  }
}

export default function FavoritesPage() {
  const [favoriteStores, setFavoriteStores] = useState<FavoriteStore[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = async () => {
    try {
      const userData = localStorage.getItem("user_data")
      if (!userData) {
        setError("Você precisa estar logado para ver seus favoritos")
        setIsLoading(false)
        return
      }

      const user = JSON.parse(userData)
      const result = await getUserFavorites(user.id)

      if (result.success) {
        setFavoriteStores(result.data || [])
      } else {
        setError(result.error)
      }
    } catch (error) {
      setError("Erro ao carregar favoritos")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemoveFavorite = async (merchantId: string) => {
    try {
      const userData = localStorage.getItem("user_data")
      if (!userData) return

      const user = JSON.parse(userData)
      const result = await removeFromFavorites(user.id, merchantId)

      if (result.success) {
        setFavoriteStores((prev) => prev.filter((fav) => fav.merchants.id !== merchantId))
      } else {
        setError("Erro ao remover favorito")
      }
    } catch (error) {
      setError("Erro ao remover favorito")
    }
  }

  const handleStoreClick = async (merchantId: string) => {
    // Incrementar clique para analytics
    await incrementMerchantClick(merchantId)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <header className="bg-green-600 text-white p-4 sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-white p-1">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Meus Favoritos</h1>
          </div>
        </header>
        <main className="p-4">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="text-white p-4 sticky top-0 z-50 bg-blue-400" role="banner">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Voltar para página inicial">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Meus Favoritos</h1>
        </div>
      </header>

      <main className="p-4" role="main">
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {favoriteStores.length > 0 ? (
          <div className="space-y-4" role="list" aria-label="Lista de lojas favoritas">
            {favoriteStores.map((favorite) => (
              <Card
                key={favorite.id}
                className={`${getPlanBorder(favorite.merchants.plan)} hover:shadow-md transition-shadow`}
                role="listitem"
              >
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={favorite.merchants.logo_url || "/placeholder.svg?height=80&width=80"}
                        alt={`Logo da ${favorite.merchants.store_name}`}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <Link
                          href={`/store/${favorite.merchants.id}`}
                          onClick={() => handleStoreClick(favorite.merchants.id)}
                          className="flex-1"
                        >
                          <h3 className="font-semibold text-gray-800 truncate hover:text-green-600 transition-colors">
                            {favorite.merchants.store_name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-2">
                          {getPlanBadge(favorite.merchants.plan)}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="p-1 text-red-500 hover:text-red-600"
                            aria-label="Remover dos favoritos"
                            onClick={() => handleRemoveFavorite(favorite.merchants.id)}
                          >
                            <Heart className="w-4 h-4 fill-current" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{favorite.merchants.category}</p>
                      <div className="space-y-1 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" aria-hidden="true" />
                          <span
                            className="truncate"
                            aria-label={`Endereço: ${favorite.merchants.street}, ${favorite.merchants.number} - ${favorite.merchants.neighborhood}`}
                          >
                            {favorite.merchants.street}, {favorite.merchants.number} - {favorite.merchants.neighborhood}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          <span aria-label="Horário: Consulte a loja">Consulte horário de funcionamento</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" aria-hidden="true" />
                          <span aria-label={`Telefone: ${favorite.merchants.phone}`}>{favorite.merchants.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💔</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Nenhum favorito ainda</h2>
            <p className="text-gray-600 mb-6">Adicione lojas aos seus favoritos para vê-las aqui</p>
            <Link href="/">
              <Button className="text-white p-4 sticky top-0 z-50 bg-blue-50">Explorar Lojas</Button>
            </Link>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2"
        role="navigation"
        aria-label="Navegação principal"
      >
        <div className="flex justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 p-2">
            <Home className="w-6 h-6 text-gray-500" />
            <span className="text-xs text-gray-500">Home</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center gap-1 p-2">
            <Heart className="w-6 h-6 text-green-600" />
            <span className="text-xs text-green-600 font-medium">Favoritos</span>
          </Link>
          <Link href="/user" className="flex flex-col items-center gap-1 p-2">
            <User className="w-6 h-6 text-gray-500" />
            <span className="text-xs text-gray-500">Usuário</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
