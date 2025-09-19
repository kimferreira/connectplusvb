"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Phone, MapPin, Instagram, Facebook, Share2, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { FavoriteButton } from "@/components/favorite-button"
import { supabase, incrementMerchantView, incrementMerchantClick } from "@/lib/supabase"

interface Store {
  id: string
  store_name: string
  category: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  phone: string
  whatsapp?: string
  plan: string
  logo_url?: string
  description?: string
  social_instagram?: string
  social_facebook?: string
  business_hours?: any
  status: string
}

export default function StorePage({ params }: { params: { id: string } }) {
  const [store, setStore] = useState<Store | null>(null)
  const [images, setImages] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    loadStoreData()
  }, [params.id])

  const loadStoreData = async () => {
    try {
      // Buscar dados da loja
      const { data: storeData, error: storeError } = await supabase
        .from("merchants")
        .select("*")
        .eq("id", params.id)
        .eq("status", "active")
        .single()

      if (storeError) {
        setError("Loja não encontrada")
        return
      }

      setStore(storeData)

      // Buscar imagens da loja
      const { data: imagesData, error: imagesError } = await supabase
        .from("merchant_images")
        .select("image_url")
        .eq("merchant_id", params.id)
        .order("created_at", { ascending: false })

      if (!imagesError && imagesData) {
        setImages(imagesData.map((img) => img.image_url))
      }

      // Incrementar visualização para analytics
      await incrementMerchantView(params.id)
    } catch (error) {
      setError("Erro ao carregar dados da loja")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePhoneClick = async () => {
    await incrementMerchantClick(params.id)
    if (store?.phone) {
      window.location.href = `tel:${store.phone}`
    }
  }

  const handleWhatsAppClick = async () => {
    await incrementMerchantClick(params.id)
    if (store?.whatsapp) {
      const cleanPhone = store.whatsapp.replace(/\D/g, "")
      window.open(`https://wa.me/55${cleanPhone}`, "_blank")
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: store?.store_name,
          text: `Confira ${store?.store_name} no Connect Villa Branca`,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Erro ao compartilhar:", error)
      }
    } else {
      // Fallback para navegadores que não suportam Web Share API
      navigator.clipboard.writeText(window.location.href)
      alert("Link copiado para a área de transferência!")
    }
  }

  const getFullAddress = () => {
    if (!store) return ""
    const parts = [store.street, store.number, store.complement, store.neighborhood, store.city, store.state].filter(
      Boolean,
    )
    return parts.join(", ")
  }

  const formatBusinessHours = (hours: any) => {
    if (!hours || typeof hours !== "object") {
      return {
        "Segunda a Sexta": "Consulte a loja",
        Sábado: "Consulte a loja",
        Domingo: "Consulte a loja",
      }
    }
    return hours
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
        <header className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 sticky top-0 z-50 shadow-lg">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 p-2">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="h-6 bg-white/20 rounded w-32 animate-pulse"></div>
          </div>
        </header>
        <main>
          <div className="p-4 space-y-4">
            <div className="h-40 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="space-y-2">
              <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
              <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (error || !store) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Loja não encontrada</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link href="/">
            <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-4 rounded-2xl shadow-lg">
              Voltar ao Início
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 sticky top-0 z-50 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 p-2">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-lg font-bold truncate">{store.store_name}</h1>
          </div>
          <div className="flex gap-2">
            <FavoriteButton merchantId={store.id} className="text-white hover:text-red-300" />
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 p-2" onClick={handleShare}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Imagens */}
        <div className="relative">
          <div className="flex overflow-x-auto gap-3 p-4 bg-white/80 backdrop-blur-sm">
            {images.length > 0 ? (
              images.map((image, index) => (
                <div key={index} className="flex-shrink-0 w-64 h-40 rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${store.store_name} - Foto ${index + 1}`}
                    width={256}
                    height={160}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="flex-shrink-0 w-64 h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-lg">
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-2">🏪</div>
                  <p className="text-sm font-medium">Sem fotos disponíveis</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Informações principais */}
          <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-1">{store.store_name}</h2>
                  <p className="text-gray-600 font-medium">{store.category}</p>
                </div>
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {store.plan === "gold" ? "🥇 OURO" : store.plan === "silver" ? "🥈 PRATA" : "🥉 BÁSICO"}
                </div>
              </div>

              {store.description && <p className="text-gray-700 mb-4 leading-relaxed">{store.description}</p>}

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{getFullAddress()}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <Phone className="w-5 h-5 text-orange-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{store.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Horário de funcionamento */}
          <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-500" />
                Horário de Funcionamento
              </h3>
              <div className="space-y-3">
                {Object.entries(formatBusinessHours(store.business_hours)).map(([day, hours]) => (
                  <div key={day} className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 font-medium">{day}</span>
                    <span className="font-semibold text-gray-800">{hours as string}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Redes sociais */}
          {(store.social_instagram || store.social_facebook) && (
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-xl">📱</span>
                  Redes Sociais
                </h3>
                <div className="flex gap-3">
                  {store.social_instagram && (
                    <Button
                      className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-xl shadow-lg"
                      onClick={() =>
                        window.open(`https://instagram.com/${store.social_instagram?.replace("@", "")}`, "_blank")
                      }
                    >
                      <Instagram className="w-4 h-4" />
                      {store.social_instagram}
                    </Button>
                  )}
                  {store.social_facebook && (
                    <Button
                      className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl shadow-lg"
                      onClick={() => window.open(`https://facebook.com/${store.social_facebook}`, "_blank")}
                    >
                      <Facebook className="w-4 h-4" />
                      Facebook
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Botões de ação */}
          <div className="flex gap-3 pb-20">
            <Button
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-4 rounded-2xl shadow-lg"
              onClick={handlePhoneClick}
            >
              <Phone className="w-5 h-5 mr-2" />
              Ligar
            </Button>
            {store.whatsapp && (
              <Button
                className="flex-1 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-semibold py-4 rounded-2xl shadow-lg"
                onClick={handleWhatsAppClick}
              >
                <span className="mr-2 text-lg">💬</span>
                WhatsApp
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
