"use client"

import { useState } from "react"
import { X, MapPin, Clock, Phone, Heart, Share2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Store {
  id: string
  name: string
  category: string
  image: string
  description: string
  address: string
  phone: string
  hours: string
  delivery: boolean
  deliveryTime: string
  deliveryFee: number
  plan: "free" | "silver" | "gold"
}

interface StoreModalProps {
  store: Store
  isOpen: boolean
  onClose: () => void
}

export default function StoreModal({ store, isOpen, onClose }: StoreModalProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  if (!isOpen) return null

  const planColors = {
    free: "bg-gray-100 text-gray-800",
    silver: "bg-gradient-to-r from-gray-400 to-gray-600 text-white",
    gold: "bg-gradient-to-r from-teal-400 to-teal-600 text-white",
  }

  const planLabels = {
    free: "Grátis",
    silver: "Prata",
    gold: "Ouro",
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header com imagem */}
        <div className="relative h-48 sm:h-64">
          <img src={store.image || "/placeholder.svg"} alt={store.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Botão fechar */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-2"
          >
            <X className="w-5 h-5" />
          </Button>

          {/* Badge do plano */}
          <div className="absolute top-4 left-4">
            <Badge className={`${planColors[store.plan]} font-medium px-3 py-1`}>{planLabels[store.plan]}</Badge>
          </div>

          {/* Info básica sobreposta */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h2 className="text-2xl font-bold mb-1">{store.name}</h2>
            <p className="text-white/90 mb-2">{store.category}</p>
          </div>
        </div>

        {/* Conteúdo scrollável */}
        <div className="p-6 max-h-[calc(90vh-12rem)] overflow-y-auto">
          {/* Ações rápidas */}
          <div className="flex gap-3 mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFavorite(!isFavorite)}
              className={`flex items-center gap-2 ${isFavorite ? "text-red-500 border-red-200" : ""}`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-500" : ""}`} />
              Favoritar
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <Share2 className="w-4 h-4" />
              Compartilhar
            </Button>
            <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
              <ExternalLink className="w-4 h-4" />
              Ver no Maps
            </Button>
          </div>

          {/* Descrição */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-2">Sobre</h3>
            <p className="text-gray-600 leading-relaxed">{store.description}</p>
          </div>

          {/* Informações de contato */}
          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Endereço</p>
                <p className="text-gray-600">{store.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Telefone</p>
                <p className="text-gray-600">{store.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Horário de funcionamento</p>
                <p className="text-gray-600">{store.hours}</p>
              </div>
            </div>
          </div>

          {/* Botão de ação principal */}
          <div className="flex gap-3">
            <Button className="flex-1 bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-medium h-12">
              <Phone className="w-4 h-4 mr-2" />
              Entrar em contato
            </Button>
            <Button variant="outline" className="flex-1 h-12 font-medium bg-transparent">
              <MapPin className="w-4 h-4 mr-2" />
              Ver Rota
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
