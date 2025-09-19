"use client"

import { useState } from "react"
import { ArrowLeft, Clock, MapPin, Phone, Share2, Heart, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const storeData = {
  id: "farmacia-saude",
  name: "Farmácia Saúde",
  category: "Farmácia",
  image: "/pharmacy-medicine.png",
  description:
    "Farmácia completa com medicamentos, produtos de higiene, beleza e suplementos. Atendimento farmacêutico especializado para sua comodidade.",
  address: "Av. Central, 456 - Vila Branca, SP",
  phone: "(12) 3456-7891",
  whatsapp: "5512345678902",
  hours: {
    monday: "07:00 - 22:00",
    tuesday: "07:00 - 22:00",
    wednesday: "07:00 - 22:00",
    thursday: "07:00 - 22:00",
    friday: "07:00 - 22:00",
    saturday: "08:00 - 20:00",
    sunday: "08:00 - 18:00",
  },
  isOpen: true,
  openUntil: "22:00",
  plan: "silver",
  specialties: ["Medicamentos", "Produtos de beleza", "Suplementos", "Atendimento especializado"],
}

export default function FarmaciaSaudePage() {
  const [isFavorite, setIsFavorite] = useState(false)

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Olá! Gostaria de entrar em contato com a ${storeData.name}.`)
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
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50">
      {/* Header */}
      <div className="relative">
        <div className="w-full h-64 bg-gradient-to-br from-teal-200 to-emerald-200 overflow-hidden">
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
      </div>

      {/* Store Info */}
      <div className="px-6 py-6 space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{storeData.name}</h1>
            <p className="text-teal-600 font-semibold text-lg mb-3">{storeData.category}</p>
            <div className="flex items-center gap-4 mb-4">
              <Badge variant={storeData.isOpen ? "default" : "destructive"} className="px-3 py-1 bg-teal-500">
                {storeData.isOpen ? `Aberto até ${storeData.openUntil}` : "Fechado"}
              </Badge>
            </div>
          </div>
        </div>

        <p className="text-gray-700 text-base leading-relaxed">{storeData.description}</p>

        {/* Specialties */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3">Especialidades</h3>
          <div className="flex flex-wrap gap-2">
            {storeData.specialties.map((specialty, index) => (
              <Badge key={index} variant="secondary" className="bg-teal-100 text-teal-700">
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
                  <p>Segunda a Sexta: {storeData.hours.monday}</p>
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
            WhatsApp
          </Button>
          <Button className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-4 text-lg font-bold rounded-xl shadow-lg">
            <Navigation className="w-5 h-5 mr-2" />
            Ver Rota
          </Button>
        </div>
      </div>
    </div>
  )
}
