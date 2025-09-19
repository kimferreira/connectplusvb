"use client"

import { useState } from "react"
import { ArrowLeft, Star, Clock, MapPin, Phone, Share2, Heart, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const storeData = {
  id: "restaurante-villa-gourmet",
  name: "Restaurante Villa Gourmet",
  category: "Restaurante",
  rating: 4.7,
  reviews: 412,
  image: "/restaurant-italian-food.png",
  description:
    "Culinária italiana autêntica com ingredientes frescos importados. Ambiente acolhedor e romântico, perfeito para jantares especiais e encontros em família.",
  address: "Rua das Palmeiras, 456 - Vila Branca, SP",
  phone: "(12) 3456-7892",
  whatsapp: "5512345678903",
  hours: {
    monday: "18:00 - 23:00",
    tuesday: "18:00 - 23:00",
    wednesday: "18:00 - 23:00",
    thursday: "18:00 - 23:00",
    friday: "18:00 - 00:00",
    saturday: "12:00 - 00:00",
    sunday: "12:00 - 22:00",
  },
  isOpen: true,
  openUntil: "23:00",
  delivery: true,
  deliveryTime: "30-45 min",
  deliveryFee: 0,
  plan: "gold",
  specialties: ["Massas artesanais", "Pizzas no forno a lenha", "Vinhos selecionados", "Sobremesas italianas"],
  products: [
    { name: "Spaghetti Carbonara", price: "R$ 32,90", category: "Massas" },
    { name: "Pizza Margherita", price: "R$ 28,50", category: "Pizzas" },
    { name: "Risotto de Camarão", price: "R$ 45,90", category: "Risotos" },
    { name: "Tiramisu", price: "R$ 18,90", category: "Sobremesas" },
    { name: "Vinho Chianti", price: "R$ 89,90", category: "Bebidas" },
    { name: "Lasanha Bolonhesa", price: "R$ 38,90", category: "Massas" },
  ],
}

export default function RestauranteVillaGourmetPage() {
  const [isFavorite, setIsFavorite] = useState(false)

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Olá! Gostaria de fazer uma reserva no ${storeData.name}.`)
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
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50">
      {/* Header */}
      <div className="relative">
        <div className="w-full h-64 bg-gradient-to-br from-red-200 to-pink-200 overflow-hidden">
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
          <Badge className="bg-gradient-to-r from-teal-400 to-teal-600 text-white px-4 py-2 text-sm font-bold shadow-lg">
            ✨ Premium
          </Badge>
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
              <Badge variant={storeData.isOpen ? "default" : "destructive"} className="px-3 py-1">
                {storeData.isOpen ? `Aberto até ${storeData.openUntil}` : "Fechado"}
              </Badge>
            </div>
          </div>
        </div>

        <p className="text-gray-700 text-base leading-relaxed">{storeData.description}</p>

        {/* Promotion Banner */}
        <Card className="bg-gradient-to-r from-teal-100 to-cyan-100 border-teal-200 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🍕</div>
              <div>
                <h4 className="font-bold text-teal-700">Promoção Especial!</h4>
                <p className="text-teal-600">20% OFF em pizzas até domingo</p>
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
                <div className="text-sm mt-1 space-y-1">
                  <p>Segunda a Quinta: {storeData.hours.monday}</p>
                  <p>Sexta: {storeData.hours.friday}</p>
                  <p>Sábado: {storeData.hours.saturday}</p>
                  <p>Domingo: {storeData.hours.sunday}</p>
                </div>
              </div>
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
            Reservar Mesa
          </Button>
          <Button className="flex-1 bg-primary hover:bg-primary/90 text-white py-4 text-lg font-bold rounded-xl shadow-lg">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Delivery
          </Button>
        </div>
      </div>
    </div>
  )
}
