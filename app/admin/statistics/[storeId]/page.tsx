"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import {
  ArrowLeft,
  BarChart3,
  TrendingUp,
  Phone,
  Navigation,
  Instagram,
  Facebook,
  Globe,
  Calendar,
  Eye,
  MousePointer,
  Share2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

// Dados simulados de estatísticas
const generateStatistics = (storeId: string, period: string) => {
  const baseMultiplier = period === "week" ? 1 : period === "month" ? 4 : period === "semester" ? 24 : 48

  return {
    totalViews: Math.floor(Math.random() * 500 + 100) * baseMultiplier,
    routeClicks: Math.floor(Math.random() * 150 + 50) * baseMultiplier,
    whatsappClicks: Math.floor(Math.random() * 200 + 80) * baseMultiplier,
    instagramClicks: Math.floor(Math.random() * 100 + 30) * baseMultiplier,
    facebookClicks: Math.floor(Math.random() * 80 + 20) * baseMultiplier,
    websiteClicks: Math.floor(Math.random() * 60 + 15) * baseMultiplier,
    shareClicks: Math.floor(Math.random() * 40 + 10) * baseMultiplier,
    dailyData: Array.from(
      { length: period === "week" ? 7 : period === "month" ? 30 : period === "semester" ? 180 : 365 },
      (_, i) => ({
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toLocaleDateString("pt-BR"),
        views: Math.floor(Math.random() * 50 + 10),
        whatsapp: Math.floor(Math.random() * 20 + 5),
        route: Math.floor(Math.random() * 15 + 3),
        social: Math.floor(Math.random() * 10 + 2),
      }),
    ).reverse(),
  }
}

// Dados das lojas para buscar informações
const stores = [
  { id: 1, name: "Padaria Central", category: "Alimentação" },
  { id: 2, name: "Restaurante Villa Gourmet", category: "Restaurante" },
  { id: 3, name: "Academia Fitness Pro", category: "Saúde e Fitness" },
  { id: 4, name: "Farmácia São José", category: "Saúde" },
  { id: 5, name: "Pet Shop Amigo Fiel", category: "Pet Shop" },
]

export default function StoreStatistics() {
  const router = useRouter()
  const params = useParams()
  const storeId = params.storeId as string

  const [period, setPeriod] = useState("month")
  const [statistics, setStatistics] = useState<any>(null)
  const [store, setStore] = useState<any>(null)

  useEffect(() => {
    // Buscar dados da loja
    const storeData = stores.find((s) => s.id.toString() === storeId)
    setStore(storeData)

    // Gerar estatísticas baseadas no período
    const stats = generateStatistics(storeId, period)
    setStatistics(stats)
  }, [storeId, period])

  if (!statistics || !store) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Carregando estatísticas...</p>
        </div>
      </div>
    )
  }

  const getPeriodLabel = (period: string) => {
    switch (period) {
      case "week":
        return "Última Semana"
      case "month":
        return "Último Mês"
      case "semester":
        return "Último Semestre"
      case "year":
        return "Último Ano"
      default:
        return "Período"
    }
  }

  const totalInteractions =
    statistics.routeClicks +
    statistics.whatsappClicks +
    statistics.instagramClicks +
    statistics.facebookClicks +
    statistics.websiteClicks +
    statistics.shareClicks

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => router.back()} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Estatísticas - {store.name}</h1>
              <p className="text-sm text-slate-600">
                {store.category} • {getPeriodLabel(period)}
              </p>
            </div>
          </div>

          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Última Semana</SelectItem>
              <SelectItem value="month">Último Mês</SelectItem>
              <SelectItem value="semester">Último Semestre</SelectItem>
              <SelectItem value="year">Último Ano</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      <main className="p-6">
        {/* Estatísticas Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Visualizações</p>
                  <p className="text-2xl font-bold text-slate-800">{statistics.totalViews.toLocaleString()}</p>
                  <p className="text-xs text-teal-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +12% vs período anterior
                  </p>
                </div>
                <Eye className="w-8 h-8 text-teal-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total de Interações</p>
                  <p className="text-2xl font-bold text-slate-800">{totalInteractions.toLocaleString()}</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +8% vs período anterior
                  </p>
                </div>
                <MousePointer className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Taxa de Conversão</p>
                  <p className="text-2xl font-bold text-slate-800">
                    {((totalInteractions / statistics.totalViews) * 100).toFixed(1)}%
                  </p>
                  <p className="text-xs text-blue-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +3% vs período anterior
                  </p>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Compartilhamentos</p>
                  <p className="text-2xl font-bold text-slate-800">{statistics.shareClicks.toLocaleString()}</p>
                  <p className="text-xs text-purple-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +15% vs período anterior
                  </p>
                </div>
                <Share2 className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detalhamento por Ação */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MousePointer className="w-5 h-5 text-teal-500" />
                Cliques por Ação
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-green-600" />
                    <span className="font-medium">WhatsApp</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">{statistics.whatsappClicks.toLocaleString()}</p>
                    <p className="text-xs text-slate-600">
                      {((statistics.whatsappClicks / totalInteractions) * 100).toFixed(1)}% do total
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Navigation className="w-5 h-5 text-blue-600" />
                    <span className="font-medium">Ver Rota</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-600">{statistics.routeClicks.toLocaleString()}</p>
                    <p className="text-xs text-slate-600">
                      {((statistics.routeClicks / totalInteractions) * 100).toFixed(1)}% do total
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Instagram className="w-5 h-5 text-pink-600" />
                    <span className="font-medium">Instagram</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-pink-600">{statistics.instagramClicks.toLocaleString()}</p>
                    <p className="text-xs text-slate-600">
                      {((statistics.instagramClicks / totalInteractions) * 100).toFixed(1)}% do total
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Facebook className="w-5 h-5 text-indigo-600" />
                    <span className="font-medium">Facebook</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-indigo-600">{statistics.facebookClicks.toLocaleString()}</p>
                    <p className="text-xs text-slate-600">
                      {((statistics.facebookClicks / totalInteractions) * 100).toFixed(1)}% do total
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">Site</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-600">{statistics.websiteClicks.toLocaleString()}</p>
                    <p className="text-xs text-slate-600">
                      {((statistics.websiteClicks / totalInteractions) * 100).toFixed(1)}% do total
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-500" />
                Resumo do Período
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center p-4 bg-teal-50 rounded-lg">
                  <p className="text-sm text-teal-600 mb-1">Melhor Dia</p>
                  <p className="font-bold text-teal-800">
                    {
                      statistics.dailyData.reduce((max, day) =>
                        day.views + day.whatsapp + day.route + day.social >
                        max.views + max.whatsapp + max.route + max.social
                          ? day
                          : max,
                      ).date
                    }
                  </p>
                  <p className="text-xs text-teal-600">
                    {statistics.dailyData.reduce((max, day) =>
                      day.views + day.whatsapp + day.route + day.social >
                      max.views + max.whatsapp + max.route + max.social
                        ? day
                        : max,
                    ).views +
                      statistics.dailyData.reduce((max, day) =>
                        day.views + day.whatsapp + day.route + day.social >
                        max.views + max.whatsapp + max.route + max.social
                          ? day
                          : max,
                      ).whatsapp +
                      statistics.dailyData.reduce((max, day) =>
                        day.views + day.whatsapp + day.route + day.social >
                        max.views + max.whatsapp + max.route + max.social
                          ? day
                          : max,
                      ).route +
                      statistics.dailyData.reduce((max, day) =>
                        day.views + day.whatsapp + day.route + day.social >
                        max.views + max.whatsapp + max.route + max.social
                          ? day
                          : max,
                      ).social}{" "}
                    interações
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600">Média Diária</p>
                    <p className="font-bold text-slate-800">
                      {Math.round(statistics.totalViews / statistics.dailyData.length)}
                    </p>
                    <p className="text-xs text-slate-500">visualizações</p>
                  </div>

                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600">Pico de Acesso</p>
                    <p className="font-bold text-slate-800">14h-18h</p>
                    <p className="text-xs text-slate-500">horário</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-slate-800">Insights</h4>
                  <div className="space-y-2">
                    <Badge variant="outline" className="w-full justify-start p-2">
                      📱 68% dos acessos via mobile
                    </Badge>
                    <Badge variant="outline" className="w-full justify-start p-2">
                      🕐 Maior engajamento à tarde
                    </Badge>
                    <Badge variant="outline" className="w-full justify-start p-2">
                      📍 85% dos usuários são da região
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gráfico Simples de Tendência */}
        <Card>
          <CardHeader className="bg-white">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-teal-500" />
              Tendência de Interações ({getPeriodLabel(period)})
            </CardTitle>
          </CardHeader>
          <CardContent className="bg-white">
            <div className="h-64 flex items-end justify-between gap-1 p-4 bg-slate-50 rounded-lg">
              {statistics.dailyData.slice(-30).map((day, index) => {
                const total = day.views + day.whatsapp + day.route + day.social
                const maxValue = Math.max(
                  ...statistics.dailyData.slice(-30).map((d) => d.views + d.whatsapp + d.route + d.social),
                )
                const height = (total / maxValue) * 200

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center group cursor-pointer"
                    style={{ minWidth: "8px" }}
                  >
                    <div
                      className="bg-teal-500 rounded-t hover:bg-teal-600 transition-colors"
                      style={{ height: `${height}px`, width: "8px" }}
                      title={`${day.date}: ${total} interações`}
                    />
                    {index % 5 === 0 && (
                      <span className="text-xs text-slate-500 mt-1 rotate-45 origin-left">
                        {day.date.split("/")[0]}/{day.date.split("/")[1]}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="flex justify-center mt-4">
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-teal-500 rounded"></div>
                  <span>Total de Interações</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
