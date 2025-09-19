"use client"

import { ArrowLeft, Search, Clock, Phone, MapPin, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

// Dados mockados para demonstração
const categoryStores = {
  padarias: [
    {
      id: 1,
      name: "Padaria Central",
      address: "Rua das Flores, 123",
      hours: "Aberto até 22h",
      phone: "(12) 3456-7890",
      plan: "gold",
      image: "/padaria-interior-aconchegante.jpg",
      specialties: ["Pães artesanais", "Doces caseiros", "Massas frescas"],
      promotion: "20% OFF em pães até domingo",
      description: "Padaria tradicional com ingredientes frescos e ambiente acolhedor.",
    },
    {
      id: 2,
      name: "Padaria do Bairro",
      address: "Av. Principal, 456",
      hours: "Aberto até 20h",
      phone: "(12) 3456-7891",
      plan: "silver",
      image: "/padaria-logo.jpg",
      specialties: ["Pão francês", "Bolos"],
    },
    {
      id: 3,
      name: "Padaria Tradicional",
      address: "Rua do Comércio, 789",
      hours: "Aberto até 19h",
      phone: "(12) 3456-7892",
      plan: "basic",
      image: "/padaria-logo.jpg",
      specialties: ["Pães diversos", "Salgados"],
    },
    {
      id: 4,
      name: "Belo Pão Padaria",
      address: "Rua das Palmeiras, 321",
      hours: "Aberto até 18h",
      phone: "(12) 3456-7893",
      plan: "basic",
      image: "/padaria-logo.jpg",
      specialties: ["Pães caseiros"],
    },
  ],
}

const sortStoresByPlan = (stores: any[]) => {
  const planOrder = { gold: 1, silver: 2, basic: 3 }
  return stores.sort(
    (a, b) => planOrder[a.plan as keyof typeof planOrder] - planOrder[b.plan as keyof typeof planOrder],
  )
}

const GoldStoreCard = ({ store }: { store: any }) => (
  <Card className="border-teal-500 overflow-hidden mb-8 border shadow-sm">
    <div className="relative h-48">
      <Image src={store.image || "/placeholder.svg"} alt={store.name} fill className="object-cover" />
      <Badge className="absolute top-3 left-3 bg-teal-500 text-white">🥇 Premium</Badge>
      <Badge className="absolute top-3 right-3 bg-green-500 text-white">• {store.hours}</Badge>
    </div>
    <CardContent className="p-4 bg-white">
      <h3 className="text-xl font-bold text-gray-800 mb-1">{store.name}</h3>
      <p className="text-teal-500 text-sm font-medium mb-2">Restaurante</p>
      <p className="text-gray-600 text-sm mb-3">{store.description}</p>

      {/* Especialidades */}
      <div className="flex flex-wrap gap-2 mb-4">
        {store.specialties.map((specialty: string, index: number) => (
          <Badge key={index} variant="secondary" className="bg-teal-100 text-teal-700 text-xs">
            {specialty}
          </Badge>
        ))}
      </div>

      {/* Promoção */}
      {store.promotion && (
        <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 mb-4 flex items-center gap-2">
          <Gift className="w-4 h-4 text-teal-600" />
          <span className="text-teal-700 text-sm font-medium">{store.promotion}</span>
        </div>
      )}

      {/* Botões */}
      <div className="flex gap-3">
        <Button className="flex-1 bg-teal-500 hover:bg-teal-600 text-white">Ver rotas</Button>
        <Button variant="outline" className="flex-1 border-teal-500 text-teal-600 hover:bg-teal-50 bg-background">
          <Phone className="w-4 h-4 mr-2" />
          WhatsApp
        </Button>
      </div>
    </CardContent>
  </Card>
)

const SilverStoreCard = ({ store }: { store: any }) => (
  <Card className="border-2 border-teal-400 rounded-xl mb-4">
    <CardContent className="p-4 bg-white">
      <div className="flex gap-3">
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={store.image || "/placeholder.svg"}
            alt={store.name}
            width={64}
            height={64}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 mb-1">{store.name}</h3>
          <div className="space-y-1 text-xs text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{store.address}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{store.hours}</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span>{store.phone}</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Button size="sm" className="bg-teal-500 hover:bg-teal-600 text-white text-xs px-3">
            Ver rotas
          </Button>
          <Button size="sm" variant="outline" className="border-teal-500 text-teal-600 text-xs px-3 bg-transparent">
            <Phone className="w-3 h-3 mr-1" />
            WhatsApp
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
)

const BasicStoreCard = ({ store }: { store: any }) => (
  <Card className="border border-teal-200 rounded-xl mb-4">
    <CardContent className="p-4 bg-white">
      <div className="flex gap-3 items-center">
        <div className="w-16 h-16 rounded-lg bg-teal-500 flex items-center justify-center flex-shrink-0">
          <span className="text-white text-2xl font-bold">{store.name.charAt(0).toUpperCase()}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 mb-1">{store.name}</h3>
          <div className="space-y-1 text-xs text-gray-500 mb-2">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span>{store.address}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{store.hours}</span>
            </div>
            <div className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              <span>{store.phone}</span>
            </div>
          </div>
        </div>
        <Button size="sm" variant="outline" className="border-teal-500 text-teal-600 text-xs bg-transparent">
          <Phone className="w-3 h-3 mr-1" />
          WhatsApp
        </Button>
      </div>
    </CardContent>
  </Card>
)

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const [searchQuery, setSearchQuery] = useState("")
  const categoryName = decodeURIComponent(params.slug).replace(/^\w/, (c) => c.toUpperCase())
  const router = useRouter()

  // Para demonstração, usando dados de padarias para todas as categorias
  const stores = categoryStores["padarias"] || []
  const sortedStores = sortStoresByPlan(stores)

  const filteredStores = sortedStores.filter((store) => store.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const goldStores = filteredStores.filter((store) => store.plan === "gold")
  const silverStores = filteredStores.filter((store) => store.plan === "silver")
  const basicStores = filteredStores.filter((store) => store.plan === "basic")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center gap-3 mb-3">
          <Link href="/categories">
            <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Voltar para categorias">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">{categoryName}</h1>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
            aria-hidden="true"
          />
          <Input
            placeholder={`Buscar em ${categoryName.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && searchQuery.trim()) {
                router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
              }
            }}
            className="pl-10 bg-white text-gray-900"
            aria-label={`Buscar lojas na categoria ${categoryName}`}
            role="searchbox"
          />
        </div>
      </header>

      <main className="p-4">
        {/* Info sobre ordenação */}
        <div className="bg-green-50 border rounded-lg p-3 mb-6 border-teal-400">
          <p className="text-sm text-green-700">
            <span className="font-medium">💡 Dica:</span> As lojas são exibidas por ordem de plano: 🥇 Ouro → 🥈 Prata →
            🥉 Básico
          </p>
        </div>

        {goldStores.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-teal-500">Lojas Destaque</h2>
              <span className="text-teal-500 text-sm font-medium">Ver mais</span>
            </div>
            {goldStores.map((store) => (
              <GoldStoreCard key={store.id} store={store} />
            ))}
          </section>
        )}

        {silverStores.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-teal-500">Lojas Populares</h2>
              <span className="text-teal-500 text-sm font-medium">Ver mais</span>
            </div>
            {silverStores.map((store) => (
              <SilverStoreCard key={store.id} store={store} />
            ))}
          </section>
        )}

        {basicStores.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-teal-500">Outras lojas</h2>
              <span className="text-teal-500 text-sm font-medium">Ver mais</span>
            </div>
            {basicStores.map((store) => (
              <BasicStoreCard key={store.id} store={store} />
            ))}
          </section>
        )}

        {filteredStores.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">Nenhuma loja encontrada para "{searchQuery}"</p>
          </div>
        )}
      </main>
    </div>
  )
}
