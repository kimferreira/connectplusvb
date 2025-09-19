"use client"

import { ArrowLeft, MapPin, Clock, Phone, Star, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

const goldStores = [
  {
    id: 1,
    name: "Padaria Central",
    category: "Padaria",
    address: "Rua das Flores, 123",
    hours: "Aberto até 22h",
    phone: "(12) 3456-7890",
    plan: "gold",
    image: "/bakery-bread-display.png",
    specialties: ["Pães artesanais", "Doces caseiros"],
    description: "Tradição em pães artesanais e doces caseiros há mais de 20 anos no bairro Vila Branca.",
    isOpen: true,
    openUntil: "22:00",
    promotion: "10% OFF em bolos de aniversário",
    rating: 4.8,
    gradient: "from-amber-400 to-orange-500",
  },
  {
    id: 3,
    name: "Restaurante Villa Gourmet",
    category: "Restaurante",
    address: "Rua das Palmeiras, 456",
    hours: "Aberto até 23h",
    phone: "(12) 3456-7892",
    plan: "gold",
    image: "/restaurant-italian-food.png",
    specialties: ["Massas artesanais", "Pizzas no forno a lenha"],
    description: "Culinária italiana autêntica com ingredientes frescos e ambiente acolhedor.",
    isOpen: true,
    openUntil: "23:00",
    promotion: "20% OFF em pizzas até domingo",
    rating: 4.9,
    gradient: "from-red-400 to-pink-500",
  },
  {
    id: 5,
    name: "Academia Fitness Pro",
    category: "Academia",
    address: "Rua do Esporte, 321",
    hours: "Aberto até 22h",
    phone: "(12) 3456-7894",
    plan: "gold",
    image: "/gym-fitness-equipment.png",
    specialties: ["Musculação", "Aulas coletivas"],
    description: "Equipamentos modernos, personal trainers qualificados e aulas em grupo.",
    isOpen: true,
    openUntil: "22:00",
    promotion: "Primeira semana grátis",
    rating: 4.7,
    gradient: "from-blue-400 to-purple-500",
  },
  {
    id: 6,
    name: "Clínica Médica Saúde+",
    category: "Clínica Médica",
    address: "Av. Principal, 890",
    hours: "Aberto até 18h",
    phone: "(12) 3456-7895",
    plan: "gold",
    image: "/pharmacy-24h-medicine.png",
    specialties: ["Consultas gerais", "Exames"],
    description: "Atendimento médico de qualidade com profissionais especializados e equipamentos modernos.",
    isOpen: true,
    openUntil: "18:00",
    promotion: "Consulta de retorno gratuita",
    rating: 4.6,
    gradient: "from-green-400 to-teal-500",
  },
  {
    id: 7,
    name: "Salão Beleza & Estilo",
    category: "Salão de Beleza",
    address: "Rua da Moda, 567",
    hours: "Aberto até 19h",
    phone: "(12) 3456-7896",
    plan: "gold",
    image: "/pharmacy-medicine.png",
    specialties: ["Cortes modernos", "Coloração"],
    description: "Salão completo com serviços de cabelo, manicure, pedicure e estética facial.",
    isOpen: true,
    openUntil: "19:00",
    promotion: "Pacote completo com 15% OFF",
    rating: 4.8,
    gradient: "from-pink-400 to-rose-500",
  },
]

export default function HighlightsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 pb-24">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 p-3"
              aria-label="Voltar para página inicial"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6" />
            <h1 className="text-xl font-bold">Lojas em Destaque</h1>
          </div>
        </div>
      </header>

      <main className="px-6 py-8" role="main">
        <div className="bg-gradient-to-r from-teal-100 to-teal-100 border rounded-2xl p-8 mb-10 shadow-lg border-slate-200">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">🥇</div>
            <h2 className="font-bold text-yellow-800 text-xl">Lojas Premium - Plano Ouro</h2>
          </div>
          <p className="text-yellow-700 mb-6 text-base leading-relaxed">
            Estas lojas investem no plano premium e oferecem benefícios exclusivos:
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm text-yellow-700">
            <div className="flex items-center gap-3">
              <span className="text-xl">✨</span>
              <span>Destaque visual</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔝</span>
              <span>Prioridade nas buscas</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">🖼️</span>
              <span>Até 5 fotos da loja</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xl">🎁</span>
              <span>Promoções especiais</span>
            </div>
          </div>
        </div>

        <div className="space-y-12" role="list" aria-label="Lista de lojas do plano ouro">
          {goldStores.map((store) => (
            <Link
              key={store.id}
              href={`/store/${store.name
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^\w-]/g, "")}`}
            >
              <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border-0 shadow-lg transform hover:scale-[1.02] mb-8">
                <CardContent className="p-0">
                  <div className={`bg-gradient-to-r ${store.gradient} p-6`}>
                    <div className="flex gap-6">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 ring-4 ring-white/50 shadow-lg">
                        <Image
                          src={store.image || "/placeholder.svg"}
                          alt={`Logo da ${store.name}`}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-white text-xl truncate">{store.name}</h3>
                            <p className="text-white/90 text-base">{store.category}</p>
                          </div>
                          
                        </div>

                        <div className="flex items-center gap-3 mb-3">
                          <Badge className="bg-yellow-400 text-yellow-900 font-semibold px-3 py-1">🥇 PREMIUM</Badge>
                          <div className="flex items-center gap-2 bg-green-500 text-white px-3 py-1 rounded-full font-medium">
                            <div className="w-2 h-2 rounded-full bg-white"></div>
                            Aberto até {store.openUntil}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white my-0">
                    <p className="text-gray-700 mb-4 leading-relaxed">{store.description}</p>

                    {/* Especialidades */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      {store.specialties.map((specialty, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-medium">
                          {specialty}
                        </span>
                      ))}
                    </div>

                    {/* Promoção */}
                    {store.promotion && (
                      <div className="bg-gradient-to-r from-orange-100 to-red-100 border border-orange-200 rounded-xl p-4 mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-orange-600 text-xl">🎁</span>
                          <span className="text-orange-800 font-semibold">{store.promotion}</span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-3 text-sm text-gray-500">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-gray-400" aria-hidden="true" />
                        <span className="truncate">{store.address}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-gray-400" aria-hidden="true" />
                        <span>{store.hours}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-gray-400" aria-hidden="true" />
                        <span>{store.phone}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {goldStores.length === 0 && (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🥇</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Nenhuma loja premium ainda</h2>
            <p className="text-gray-600 mb-8 text-lg">Em breve teremos lojas do plano ouro aqui</p>
            <Link href="/">
              <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg text-lg">
                Explorar Lojas
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
