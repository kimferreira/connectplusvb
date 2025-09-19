"use client"

import { ArrowLeft, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState } from "react"

const allCategories = [
  { name: "Açougue", emoji: "���", gradient: "from-red-400 to-red-600" },
  { name: "Academia", emoji: "💪", gradient: "from-teal-400 to-teal-600" },
  { name: "Acessórios", emoji: "👜", gradient: "from-pink-400 to-pink-600" },
  { name: "Agências de turismo", emoji: "✈️", gradient: "from-blue-400 to-blue-600" },
  { name: "Autoescolas", emoji: "🚗", gradient: "from-gray-400 to-gray-600" },
  { name: "Autopeças", emoji: "🔧", gradient: "from-slate-400 to-slate-600" },
  { name: "Bancos", emoji: "🏦", gradient: "from-green-400 to-green-600" },
  { name: "Barbearia", emoji: "✂️", gradient: "from-teal-400 to-teal-600" },
  { name: "Bares", emoji: "🍺", gradient: "from-teal-400 to-teal-600" },
  { name: "Bazares", emoji: "🛍️", gradient: "from-purple-400 to-purple-600" },
  { name: "Borracharia", emoji: "🛞", gradient: "from-stone-400 to-stone-600" },
  { name: "Cafés", emoji: "☕", gradient: "from-teal-500 to-teal-700" },
  { name: "Centros de estética", emoji: "✨", gradient: "from-pink-400 to-rose-600" },
  { name: "Clínicas médicas", emoji: "🏥", gradient: "from-blue-400 to-blue-600" },
  { name: "Clínicas veterinárias", emoji: "🐕", gradient: "from-green-400 to-green-600" },
  { name: "Consultórios odontológicos", emoji: "🦷", gradient: "from-cyan-400 to-cyan-600" },
  { name: "Empórios", emoji: "🏪", gradient: "from-indigo-400 to-indigo-600" },
  { name: "Escritórios de contabilidade", emoji: "📊", gradient: "from-teal-400 to-teal-600" },
  { name: "Farmácias", emoji: "💊", gradient: "from-emerald-400 to-emerald-600" },
  { name: "Floriculturas", emoji: "🌸", gradient: "from-pink-400 to-pink-600" },
  { name: "Hortifrutis", emoji: "🍎", gradient: "from-green-400 to-green-600" },
  { name: "Imobiliárias", emoji: "🏠", gradient: "from-blue-400 to-blue-600" },
  { name: "Lanchonetes", emoji: "🥪", gradient: "from-teal-400 to-teal-600" },
  { name: "Lava-rápidos", emoji: "🚿", gradient: "from-blue-400 to-blue-600" },
  { name: "Lavanderias", emoji: "👕", gradient: "from-cyan-400 to-cyan-600" },
  { name: "Livrarias", emoji: "📚", gradient: "from-teal-400 to-teal-600" },
  { name: "Lojas de artigos esportivos", emoji: "🏆", gradient: "from-teal-400 to-teal-600" },
  { name: "Lojas de brinquedos", emoji: "🧸", gradient: "from-pink-400 to-pink-600" },
  { name: "Lojas de calçados", emoji: "👟", gradient: "from-slate-400 to-slate-600" },
  { name: "Lojas de conveniência", emoji: "🏪", gradient: "from-indigo-400 to-indigo-600" },
  { name: "Lojas de decoração", emoji: "🎨", gradient: "from-purple-400 to-purple-600" },
  { name: "Lojas de eletrônicos", emoji: "📱", gradient: "from-gray-400 to-gray-600" },
  { name: "Lojas de materiais de construção", emoji: "🔨", gradient: "from-teal-400 to-teal-600" },
  { name: "Lojas de móveis", emoji: "🛋️", gradient: "from-teal-400 to-teal-600" },
  { name: "Lojas de roupas", emoji: "👗", gradient: "from-pink-400 to-pink-600" },
  { name: "Lojas de utensílios domésticos", emoji: "🍴", gradient: "from-teal-400 to-teal-600" },
  { name: "Lotéricas", emoji: "🎫", gradient: "from-green-400 to-green-600" },
  { name: "Mercearias", emoji: "🛒", gradient: "from-emerald-400 to-emerald-600" },
  { name: "Oficinas mecânicas", emoji: "⚙️", gradient: "from-stone-400 to-stone-600" },
  { name: "Padarias", emoji: "🍞", gradient: "from-teal-400 to-teal-600" },
  { name: "Papelarias", emoji: "📝", gradient: "from-blue-400 to-blue-600" },
  { name: "Peixarias", emoji: "🐟", gradient: "from-cyan-400 to-cyan-600" },
  { name: "Pet shops", emoji: "🐾", gradient: "from-green-400 to-green-600" },
  { name: "Postos de combustível", emoji: "⛽", gradient: "from-red-400 to-red-600" },
  { name: "Quitandas", emoji: "🥕", gradient: "from-teal-400 to-teal-600" },
  { name: "Restaurantes", emoji: "🍽️", gradient: "from-red-400 to-red-600" },
  { name: "Salões de beleza", emoji: "💇", gradient: "from-pink-400 to-pink-600" },
  { name: "Sorveterias", emoji: "🍦", gradient: "from-blue-400 to-blue-600" },
  { name: "Supermercados", emoji: "🏬", gradient: "from-green-400 to-green-600" },
]

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCategories = allCategories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 p-2"
              aria-label="Voltar para página inicial"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Todas as Categorias</h1>
        </div>
      </header>

      <main className="p-4" role="main" aria-label="Lista de todas as categorias">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Input
            placeholder="Buscar categoria..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10 border-0 bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl h-12 text-base"
            aria-label="Buscar categoria específica"
            role="searchbox"
          />
          <Search
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4" role="grid" aria-label="Grade completa de categorias">
          {filteredCategories.map((category, index) => (
            <Link
              key={category.name}
              href={`/category/${encodeURIComponent(category.name.toLowerCase())}`}
              aria-label={`Acessar categoria ${category.name}`}
              role="gridcell"
            >
              <div className="group cursor-pointer">
                <div
                  className={`bg-gradient-to-br ${category.gradient} rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group-hover:-translate-y-1`}
                  role="img"
                  aria-label={`Categoria ${category.name}`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2 filter drop-shadow-sm">{category.emoji}</div>
                    <span className="text-white font-semibold text-sm leading-tight block">{category.name}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredCategories.length === 0 && searchQuery && (
          <div className="text-center py-12" role="status" aria-live="polite" aria-label="Resultado da busca">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Nenhuma categoria encontrada</h2>
            <p className="text-gray-600">Tente buscar por outro termo: "{searchQuery}"</p>
          </div>
        )}
      </main>
    </div>
  )
}
