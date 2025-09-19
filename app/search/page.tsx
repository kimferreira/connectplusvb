"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { ArrowLeft, Search, MapPin, Clock, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { searchMerchants, incrementMerchantView, incrementMerchantClick } from "@/lib/supabase"

interface Store {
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
  description: string
  status: string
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

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""

  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [activeTab, setActiveTab] = useState("all")
  const [stores, setStores] = useState<Store[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (searchQuery.trim() !== "") {
      performSearch(searchQuery)
    } else {
      // Carregar todas as lojas quando não há busca
      loadAllStores()
    }
  }, [searchQuery])

  const loadAllStores = async () => {
    setIsLoading(true)
    try {
      const result = await searchMerchants("")
      if (result.success) {
        setStores(result.data || [])
      } else {
        setError(result.error)
      }
    } catch (error) {
      setError("Erro ao carregar lojas")
    } finally {
      setIsLoading(false)
    }
  }

  const performSearch = async (query: string) => {
    setIsLoading(true)
    setError("")

    try {
      const result = await searchMerchants(query)
      if (result.success) {
        setStores(result.data || [])

        // Incrementar views para analytics das lojas encontradas
        result.data?.forEach((store) => {
          incrementMerchantView(store.id)
        })
      } else {
        setError(result.error)
      }
    } catch (error) {
      setError("Erro ao realizar busca")
    } finally {
      setIsLoading(false)
    }
  }

  const handleStoreClick = async (storeId: string) => {
    // Incrementar clique para analytics
    await incrementMerchantClick(storeId)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      performSearch(searchQuery.trim())
    }
  }

  const totalResults = stores.length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-600 text-white p-4 sticky top-0 z-50" role="banner">
        <div className="flex items-center gap-3 mb-3">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Voltar para página inicial">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Buscar</h1>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit}>
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
              aria-hidden="true"
            />
            <Input
              placeholder="Buscar lojas, produtos, serviços..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white text-gray-900"
              aria-label="Campo de busca"
              role="searchbox"
              autoFocus
            />
          </div>
        </form>
      </header>

      <main className="p-4">
        {/* Loading */}
        {isLoading && (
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
        )}

        {/* Error */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Resultados */}
        {!isLoading && searchQuery.trim() !== "" && (
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              {totalResults > 0 ? (
                <>
                  <span className="font-medium">
                    {totalResults} resultado{totalResults !== 1 ? "s" : ""}
                  </span>{" "}
                  para "<span className="font-medium">{searchQuery}</span>"
                </>
              ) : (
                <>
                  Nenhum resultado encontrado para "<span className="font-medium">{searchQuery}</span>"
                </>
              )}
            </p>
          </div>
        )}

        {/* Lojas */}
        {!isLoading && stores.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span>🏪</span>
              Lojas ({stores.length})
            </h3>
            <div className="space-y-3">
              {stores.map((store) => (
                <Link key={store.id} href={`/store/${store.id}`} onClick={() => handleStoreClick(store.id)}>
                  <Card className={`${getPlanBorder(store.plan)} hover:shadow-md transition-shadow cursor-pointer`}>
                    <CardContent className="p-4">
                      <div className="flex gap-3">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={store.logo_url || "/placeholder.svg?height=80&width=80"}
                            alt={`Logo da ${store.store_name}`}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="font-semibold text-gray-800 truncate">{store.store_name}</h4>
                            {getPlanBadge(store.plan)}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{store.category}</p>
                          {store.description && (
                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{store.description}</p>
                          )}
                          <div className="space-y-1 text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span className="truncate">
                                {store.street}, {store.number} - {store.neighborhood}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>Consulte horário de funcionamento</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              <span>{store.phone}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Nenhum resultado */}
        {!isLoading && searchQuery.trim() !== "" && stores.length === 0 && !error && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Nenhum resultado encontrado</h2>
            <p className="text-gray-600 mb-6">Tente buscar por outros termos ou verifique a ortografia</p>
            <div className="space-y-2 text-sm text-gray-500">
              <p>
                <strong>Dicas de busca:</strong>
              </p>
              <p>• Use palavras-chave simples como "pizza", "farmácia", "pão"</p>
              <p>• Busque por categoria: "restaurante", "padaria", "academia"</p>
              <p>• Procure por nome da loja ou produto específico</p>
            </div>
          </div>
        )}

        {/* Sugestões quando não há busca */}
        {!isLoading && searchQuery.trim() === "" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">🔥 Buscas Populares</h3>
              <div className="flex flex-wrap gap-2">
                {["Pizza", "Farmácia", "Pão", "Academia", "Supermercado", "Restaurante"].map((term) => (
                  <Button
                    key={term}
                    variant="outline"
                    size="sm"
                    onClick={() => setSearchQuery(term)}
                    className="text-sm"
                  >
                    {term}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-3">📂 Buscar por Categoria</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Alimentação", emoji: "🍕" },
                  { name: "Saúde", emoji: "💊" },
                  { name: "Beleza", emoji: "💄" },
                  { name: "Esportes", emoji: "🏋️" },
                  { name: "Compras", emoji: "🛒" },
                  { name: "Serviços", emoji: "🔧" },
                ].map((category) => (
                  <Button
                    key={category.name}
                    variant="outline"
                    className="justify-start h-12 bg-transparent"
                    onClick={() => setSearchQuery(category.name)}
                  >
                    <span className="mr-2 text-lg">{category.emoji}</span>
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Mostrar todas as lojas quando não há busca */}
            {stores.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">🏪 Todas as Lojas</h3>
                <div className="space-y-3">
                  {stores.slice(0, 5).map((store) => (
                    <Link key={store.id} href={`/store/${store.id}`} onClick={() => handleStoreClick(store.id)}>
                      <Card className={`${getPlanBorder(store.plan)} hover:shadow-md transition-shadow cursor-pointer`}>
                        <CardContent className="p-4">
                          <div className="flex gap-3">
                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                              <Image
                                src={store.logo_url || "/placeholder.svg?height=64&width=64"}
                                alt={`Logo da ${store.store_name}`}
                                width={64}
                                height={64}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between mb-1">
                                <h4 className="font-semibold text-gray-800 truncate">{store.store_name}</h4>
                                {getPlanBadge(store.plan)}
                              </div>
                              <p className="text-sm text-gray-600 mb-1">{store.category}</p>
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <MapPin className="w-3 h-3" />
                                <span className="truncate">
                                  {store.neighborhood}, {store.city}
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                  {stores.length > 5 && (
                    <p className="text-center text-sm text-gray-500 mt-4">E mais {stores.length - 5} lojas...</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
