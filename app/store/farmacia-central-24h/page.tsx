"use client"

import { useState } from "react"
import { ArrowLeft, Star, Clock, MapPin, Phone, Share2, Heart, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const storeData = {
  id: "farmacia-central-24h",
  name: "Farmácia Central 24h",
  category: "Farmácia",
  rating: 4.9,
  reviews: 298,
  image: "/pharmacy-24h-medicine.png",
  description:
    "Atendimento 24 horas com delivery gratuito e ampla variedade de medicamentos. Farmacêuticos especializados sempre disponíveis para orientação.",
  address: "Av. Principal, 789 - Vila Branca, SP",
  phone: "(12) 3456-7893",
  whatsapp: "5512345678904",
  hours: {
    monday: "24 horas",
    tuesday: "24 horas",
    wednesday: "24 horas",
    thursday: "24 horas",
    friday: "24 horas",
    saturday: "24 horas",
    sunday: "24 horas",
  },
  isOpen: true,
  openUntil: "24h",
  delivery: true,
  deliveryTime: "15-30 min",
  deliveryFee: 3.99,
  plan: "silver",
  specialties: ["Atendimento 24h", "Delivery rápido", "Medicamentos especiais", "Produtos de beleza"],
  products: [
    { name: "Paracetamol 750mg", price: "R$ 12,90", category: "Medicamentos" },
    { name: "Omeprazol 20mg", price: "R$ 18,50", category: "Medicamentos" },
    { name: "Vitamina D3", price: "R$ 25,90", category: "Suplementos" },
    { name: "Máscara Facial", price: "R$ 15,90", category: "Beleza" },
    { name: "Teste de Gravidez", price: "R$ 8,90", category: "Testes" },
    { name: "Álcool em Gel", price: "R$ 6,50", category: "Higiene" },
  ],
}

export default function FarmaciaCentral24hPage() {
  const [isFavorite, setIsFavorite] = useState(false)

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Olá! Gostaria de fazer um pedido na ${storeData.name}.`)
    window.open(`https://wa.me/${storeData.whatsapp}?text=${message}`, "_blank")
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: storeData.name,
        text: storeData.description,
        url: window.location.href,
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <div className="relative">
        <div className="w-full h-64 bg-gradient-to-br from-blue-200 to-cyan-200 overflow-hidden">
          <img
            src={storeData.image || "/placeholder.svg"}
            alt={storeData.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute top-4 left-4">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>

        <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-blue-600 text-white px-4 py-2 text-sm font-bold shadow-lg">🕐 24 HORAS</Badge>
        </div>
      </div>

      {/* Store Info */}
      <div className="px-6 py-6 space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{storeData.name}</h1>
            <p className="text-primary font-semibold text-lg mb-3">{storeData.category}</p>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-bold text-gray-800">{storeData.rating}</span>
                <span className="text-gray-600">({storeData.reviews} avaliações)</span>
              </div>
              <Badge variant="default" className="px-3 py-1 bg-green-600">
                Aberto 24h
              </Badge>
            </div>
          </div>
        </div>

        <p className="text-gray-700 text-base leading-relaxed">{storeData.description}</p>

        {/* Promotion Banner */}
        <Card className="bg-gradient-to-r from-green-100 to-emerald-100 border-green-200 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🚚</div>
              <div>
                <h4 className="font-bold text-green-700">Frete Grátis!</h4>
                <p className="text-green-600">Acima de R$ 50 em medicamentos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Specialties */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">Especialidades</h3>
          <div className="flex flex-wrap gap-2">
            {storeData.specialties.map((specialty, index) => (
              <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                {specialty}
              </Badge>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <Card className="shadow-lg">
          <CardContent className="p-6 space-y-4">
            <h3 className="font-bold text-gray-800 text-lg">Informações de Contato</h3>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">{storeData.address}</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">{storeData.phone}</span>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gray-600" />
              <div className="text-gray-700">
                <p className="font-semibold">Horário de Funcionamento:</p>
                <div className="text-sm mt-1">
                  <p className="text-green-600 font-bold">Aberto 24 horas - Todos os dias</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products */}
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <h3 className="font-bold text-gray-800 text-lg mb-4">Produtos em Destaque</h3>
            <div className="grid grid-cols-2 gap-4">
              {storeData.products.map((product, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800">{product.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                  <p className="font-bold text-primary">{product.price}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <Button
            onClick={handleWhatsApp}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 text-lg font-bold rounded-xl shadow-lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            WhatsApp
          </Button>
          <Button className="flex-1 bg-primary hover:bg-primary/90 text-white py-4 text-lg font-bold rounded-xl shadow-lg">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Fazer Pedido
          </Button>
        </div>
      </div>
    </div>
  )
}
