"use client"

import { useState, useEffect } from "react"
import { Menu, Home, Star, User, ArrowRight, ChevronLeft, ChevronRight, MapPin, Clock, Phone, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { useRouter } from "next/navigation"
import StoreModal from "@/components/store-modal"

const categories = [
  {
    name: "Açougue",
    icon: "🥩",
    gradient: "from-red-400 to-red-600",
    bgColor: "bg-red-50",
    textColor: "text-red-700",
  },
  {
    name: "Academia",
    icon: "💪",
    gradient: "from-teal-400 to-teal-600",
    bgColor: "bg-teal-50",
    textColor: "text-teal-700",
  },
  {
    name: "Acessórios",
    icon: "👜",
    gradient: "from-purple-400 to-purple-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
  },
  {
    name: "Autopeças",
    icon: "🔧",
    gradient: "from-gray-400 to-gray-600",
    bgColor: "bg-gray-50",
    textColor: "text-gray-700",
  },
  {
    name: "Barbearia",
    icon: "✂️",
    gradient: "from-teal-400 to-teal-600",
    bgColor: "bg-teal-50",
    textColor: "text-teal-700",
  },
  {
    name: "Borracharia",
    icon: "🛞",
    gradient: "from-slate-400 to-slate-600",
    bgColor: "bg-slate-50",
    textColor: "text-slate-700",
  },
]

const popularStores = [
  {
    id: 1,
    name: "Padaria Central",
    category: "Padaria",
    image: "/bakery-bread-display.png",
    rating: 4.8,
    deliveryTime: "15-25 min",
    gradient: "from-teal-400 to-teal-600",
  },
  {
    id: 2,
    name: "Farmácia Saúde",
    category: "Farmácia",
    image: "/pharmacy-medicine.png",
    rating: 4.9,
    deliveryTime: "10-20 min",
    gradient: "from-green-400 to-green-600",
  },
]

const featuredStores = [
  {
    id: 1,
    name: "Restaurante Villa Gourmet",
    category: "Restaurante",
    address: "Rua das Palmeiras, 456",
    phone: "(12) 3456-7890",
    plan: "gold",
    image: "/restaurant-italian-food.png",
    description: "Culinária italiana autêntica com ingredientes frescos e ambiente acolhedor.",
    specialties: ["Massas artesanais", "Pizzas no forno a lenha", "Vinhos selecionados"],
    isOpen: true,
    openUntil: "23:00",
    promotion: "20% OFF em pizzas até domingo",
    rating: 4.7,
    deliveryFee: "Grátis",
  },
  {
    id: 2,
    name: "Farmácia Central 24h",
    category: "Farmácia",
    address: "Av. Principal, 789",
    phone: "(12) 3456-7891",
    plan: "silver",
    image: "/pharmacy-24h-medicine.png",
    description: "Atendimento 24 horas com delivery gratuito e ampla variedade de medicamentos.",
    specialties: ["Delivery 24h", "Medicamentos especiais", "Produtos de beleza"],
    isOpen: true,
    openUntil: "24h",
    promotion: "Frete grátis acima de R$ 50",
    rating: 4.9,
    deliveryFee: "R$ 3,99",
  },
  {
    id: 3,
    name: "Academia Fitness Pro",
    category: "Academia",
    address: "Rua do Esporte, 321",
    phone: "(12) 3456-7892",
    plan: "gold",
    image: "/gym-fitness-equipment.png",
    description: "Equipamentos modernos, personal trainers qualificados e aulas em grupo.",
    specialties: ["Musculação", "Aulas coletivas", "Personal trainer"],
    isOpen: true,
    openUntil: "22:00",
    promotion: "Primeira semana grátis",
    rating: 4.6,
    deliveryFee: "N/A",
  },
]

const banners = [
  {
    id: 1,
    type: "merchant",
    title: "Cadastre sua Loja",
    subtitle: "Seja um parceiro Villa Branca",
    description: "Aumente suas vendas e alcance mais clientes",
    buttonText: "Começar Agora",
    buttonLink: "/plans",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    icon: "🏪",
    pattern: "dots",
  },
  {
    id: 2,
    type: "promotion",
    title: "Super Ofertas",
    subtitle: "Até 50% OFF",
    description: "Nas melhores lojas da Vila Branca",
    buttonText: "Ver Ofertas",
    buttonLink: "/promotions",
    gradient: "from-teal-500 via-blue-500 to-cyan-500",
    icon: "🎁",
    pattern: "waves",
  },
  {
    id: 3,
    type: "delivery",
    title: "Delivery Rápido",
    subtitle: "Em até 30 minutos",
    description: "Receba seus pedidos super rápido",
    buttonText: "Pedir Agora",
    buttonLink: "/delivery",
    gradient: "from-blue-500 via-purple-500 to-indigo-500",
    icon: "🚀",
    pattern: "circles",
  },
]

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentBanner, setCurrentBanner] = useState(0)
  const [selectedStore, setSelectedStore] = useState<any>(null)
  const [isStoreModalOpen, setIsStoreModalOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case "gold":
        return (
          <span className="bg-gradient-to-r from-amber-400 to-amber-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">
            ✨ Premium
          </span>
        )
      case "silver":
        return (
          <span className="bg-gradient-to-r from-gray-300 to-gray-500 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">
            ⭐ Plus
          </span>
        )
      default:
        return (
          <span className="bg-gradient-to-r from-green-400 to-green-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">
            🌟 Básico
          </span>
        )
    }
  }

  const currentBannerData = banners[currentBanner]

  const openStoreModal = (store: any) => {
    const modalStore = {
      id: store.id.toString(),
      name: store.name,
      category: store.category,
      rating: store.rating,
      reviews: Math.floor(Math.random() * 500) + 50,
      image: store.image,
      description: store.description,
      address: store.address,
      phone: store.phone,
      hours: store.isOpen ? `Aberto até ${store.openUntil}` : "Fechado",
      delivery: store.category !== "Academia",
      deliveryTime: store.deliveryTime || "20-30 min",
      deliveryFee:
        store.deliveryFee === "Grátis"
          ? 0
          : Number.parseFloat(store.deliveryFee?.replace("R$ ", "").replace(",", ".") || "5.99"),
      plan: store.plan,
    }
    setSelectedStore(modalStore)
    setIsStoreModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50">
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Menu className="w-6 h-6 text-white" />
            <div>
              <p className="text-white/80 text-xs">Bem-vindo ao</p>
              <h1 className="text-white font-bold text-lg">Villa Branca</h1>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1">
            <MapPin className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">Vila Branca</span>
          </div>
        </div>
      </header>

      <main className="px-6 space-y-8 pb-24" role="main">
        <div className="relative -mt-8 z-10">
          <div className="bg-white rounded-2xl shadow-xl p-2 py-2.5 my-10">
            <Input
              placeholder="🔍 Buscar lojas, produtos ou serviços..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
                }
              }}
              className="border-0 text-base py-5 px-5 bg-transparent focus:ring-0"
            />
          </div>
        </div>

        <div className="relative mb-8">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentBanner * 100}%)` }}
            >
              {banners.map((banner, index) => (
                <div
                  key={banner.id}
                  className={`w-full flex-shrink-0 bg-gradient-to-br ${banner.gradient} p-8 relative overflow-hidden min-h-[200px]`}
                >
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 right-4 text-6xl">{banner.icon}</div>
                    <div className="absolute bottom-4 left-4 text-4xl">{banner.icon}</div>
                  </div>

                  <div className="relative z-10 text-white">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{banner.icon}</span>
                      <span className="text-sm font-semibold bg-gray-900/80 text-white px-3 py-1 rounded-full">
                        {banner.subtitle}
                      </span>
                    </div>

                    <h2 className="text-2xl font-bold mb-2 text-white drop-shadow-lg">{banner.title}</h2>
                    <p className="text-white drop-shadow-md mb-6 text-base">{banner.description}</p>

                    <Link href={banner.buttonLink}>
                      <Button className="bg-white text-gray-800 hover:bg-gray-100 font-bold px-6 py-3 rounded-xl shadow-lg transition-all duration-300 hover:scale-105">
                        {banner.buttonText}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={prevBanner}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={nextBanner}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          <div className="flex justify-center mt-4 space-x-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentBanner(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentBanner ? "bg-primary scale-125" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Categorias</h2>
            <Link href="/categories">
              <Button variant="ghost" className="text-primary font-semibold">
                Ver todas
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category.name} href={`/category/${category.name.toLowerCase()}`} className="category-card">
                <div className={`${category.bgColor} rounded-2xl p-4 text-center shadow-lg border border-white/50`}>
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <span className={`text-sm font-bold ${category.textColor}`}>{category.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Populares</h2>
            <Link href="/popular">
              <Button variant="ghost" className="font-semibold text-teal-400">
                Ver mais
              </Button>
            </Link>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4">
            {popularStores.map((store) => (
              <Card
                key={store.id}
                className="flex-shrink-0 w-64 store-card shadow-lg border-0 cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() =>
                  openStoreModal({
                    ...store,
                    description: `Deliciosos produtos frescos e atendimento de qualidade em ${store.category.toLowerCase()}.`,
                    address: "Rua das Flores, 123 - Vila Branca",
                    phone: "(12) 3456-7890",
                    plan: "silver",
                    isOpen: true,
                    openUntil: "18:00",
                    deliveryFee: "Grátis",
                  })
                }
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${store.gradient} rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg`}
                    >
                      {store.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{store.name}</h3>
                      <p className="text-sm text-gray-600">{store.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-bold text-gray-700">{store.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">{store.deliveryTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800">Destaques</h2>
            <Link href="/highlights">
              <Button variant="ghost" className="font-semibold text-teal-400">
                Ver todos
              </Button>
            </Link>
          </div>

          <div className="space-y-6">
            {featuredStores.map((store) => (
              <Card
                key={store.id}
                className="store-card shadow-xl border-0 overflow-hidden bg-gradient-to-r from-white to-gray-50 cursor-pointer hover:shadow-2xl transition-shadow"
                onClick={() => openStoreModal(store)}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="w-full h-40 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                      <img
                        src={store.image || "/placeholder.svg"}
                        alt={store.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="absolute top-3 left-3">{getPlanBadge(store.plan)}</div>

                    <div className="absolute top-3 right-3">
                      <div
                        className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
                          store.isOpen ? "bg-green-500 text-white" : "bg-red-500 text-white"
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full ${store.isOpen ? "bg-green-200" : "bg-red-200"}`}></div>
                        {store.isOpen ? `Aberto até ${store.openUntil}` : "Fechado"}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-gray-800 mb-1">{store.name}</h3>
                        <p className="font-semibold text-teal-400">{store.category}</p>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">{store.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {store.specialties.slice(0, 3).map((specialty, index) => (
                        <span
                          key={index}
                          className="text-xs px-3 py-1 rounded-full font-semibold bg-teal-400 text-white"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>

                    {store.promotion && (
                      <div className="bg-gradient-to-r from-teal-100 to-cyan-100 border border-teal-200 rounded-xl p-3 mb-4">
                        <div className="flex items-center gap-2">
                          <Gift className="w-5 h-5 text-teal-600" />
                          <span className="text-teal-700 font-bold text-sm">{store.promotion}</span>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span className="truncate">{store.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        <span>{store.phone}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200/50 p-2 shadow-2xl">
        <div className="flex justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 p-3 rounded-xl bg-teal-50">
            <Home className="w-6 h-6 text-teal-400" />
            <span className="text-xs font-bold text-teal-500">Início</span>
          </Link>
          <Link
            href="/highlights"
            className="flex flex-col items-center gap-1 p-3 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <Star className="w-6 h-6 text-gray-500" />
            <span className="text-xs text-gray-500">Destaques</span>
          </Link>
          <Link
            href="/user"
            className="flex flex-col items-center gap-1 p-3 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <User className="w-6 h-6 text-gray-500" />
            <span className="text-xs text-gray-500">Perfil</span>
          </Link>
        </div>
      </nav>

      {selectedStore && (
        <StoreModal
          store={selectedStore}
          isOpen={isStoreModalOpen}
          onClose={() => {
            setIsStoreModalOpen(false)
            setSelectedStore(null)
          }}
        />
      )}
    </div>
  )
}
