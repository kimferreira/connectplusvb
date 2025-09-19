"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, TrendingUp, Eye, MousePointer, Heart, Search, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { getMerchantAnalytics } from "@/lib/supabase"

interface AnalyticsData {
  id: string
  merchant_id: string
  date: string
  views: number
  clicks: number
  favorites: number
  searches: number
}

interface AnalyticsSummary {
  totalViews: number
  totalClicks: number
  totalFavorites: number
  totalSearches: number
  avgViews: number
  avgClicks: number
  avgFavorites: number
  avgSearches: number
}

export default function MerchantAnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([])
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null)
  const [selectedPeriod, setSelectedPeriod] = useState("7")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [merchantData, setMerchantData] = useState<any>(null)

  useEffect(() => {
    // Verificar se é um lojista logado
    const userData = localStorage.getItem("user_data")
    const userType = localStorage.getItem("user_type")

    if (!userData || userType !== "merchant") {
      window.location.href = "/auth/merchant-login"
      return
    }

    const merchant = JSON.parse(userData)
    setMerchantData(merchant)
    loadAnalytics(merchant.id, Number.parseInt(selectedPeriod))
  }, [selectedPeriod])

  const loadAnalytics = async (merchantId: string, days: number) => {
    setIsLoading(true)
    setError("")

    try {
      const result = await getMerchantAnalytics(merchantId, days)

      if (result.success) {
        const data = result.data || []
        setAnalyticsData(data)

        // Calcular resumo
        const totalViews = data.reduce((sum, item) => sum + item.views, 0)
        const totalClicks = data.reduce((sum, item) => sum + item.clicks, 0)
        const totalFavorites = data.reduce((sum, item) => sum + item.favorites, 0)
        const totalSearches = data.reduce((sum, item) => sum + item.searches, 0)

        setSummary({
          totalViews,
          totalClicks,
          totalFavorites,
          totalSearches,
          avgViews: data.length > 0 ? Math.round(totalViews / data.length) : 0,
          avgClicks: data.length > 0 ? Math.round(totalClicks / data.length) : 0,
          avgFavorites: data.length > 0 ? Math.round(totalFavorites / data.length) : 0,
          avgSearches: data.length > 0 ? Math.round(totalSearches / data.length) : 0,
        })
      } else {
        setError(result.error)
      }
    } catch (error) {
      setError("Erro ao carregar analytics")
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    })
  }

  const getGrowthPercentage = (current: number, previous: number) => {
    if (previous === 0) return current > 0 ? 100 : 0
    return Math.round(((current - previous) / previous) * 100)
  }

  const getGrowthColor = (percentage: number) => {
    if (percentage > 0) return "text-green-600"
    if (percentage < 0) return "text-red-600"
    return "text-gray-600"
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-green-600 text-white p-4 sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <Link href="/merchant/dashboard">
              <Button variant="ghost" size="sm" className="text-white p-1">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Analytics</h1>
          </div>
        </header>
        <main className="p-4">
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-4">
                  <div className="h-20 bg-gray-200 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/merchant/dashboard">
              <Button variant="ghost" size="sm" className="text-white p-1" aria-label="Voltar">
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Analytics</h1>
          </div>
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32 bg-white text-gray-900">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 dias</SelectItem>
              <SelectItem value="15">15 dias</SelectItem>
              <SelectItem value="30">30 dias</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      <main className="p-4" role="main">
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Resumo Geral */}
        {summary && (
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Eye className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Visualizações</p>
                    <p className="text-xl font-bold text-gray-800">{summary.totalViews}</p>
                    <p className="text-xs text-gray-500">Média: {summary.avgViews}/dia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <MousePointer className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Cliques</p>
                    <p className="text-xl font-bold text-gray-800">{summary.totalClicks}</p>
                    <p className="text-xs text-gray-500">Média: {summary.avgClicks}/dia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Favoritos</p>
                    <p className="text-xl font-bold text-gray-800">{summary.totalFavorites}</p>
                    <p className="text-xs text-gray-500">Média: {summary.avgFavorites}/dia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Search className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Buscas</p>
                    <p className="text-xl font-bold text-gray-800">{summary.totalSearches}</p>
                    <p className="text-xs text-gray-500">Média: {summary.avgSearches}/dia</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Taxa de Conversão */}
        {summary && summary.totalViews > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Taxa de Conversão
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Visualizações → Cliques</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.round((summary.totalClicks / summary.totalViews) * 100)}%
                  </p>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <p className="text-sm text-gray-600">Visualizações → Favoritos</p>
                  <p className="text-2xl font-bold text-red-600">
                    {Math.round((summary.totalFavorites / summary.totalViews) * 100)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Dados Diários */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Dados Diários - Últimos {selectedPeriod} dias
            </CardTitle>
          </CardHeader>
          <CardContent>
            {analyticsData.length > 0 ? (
              <div className="space-y-3">
                {analyticsData.map((item, index) => {
                  const previousItem = analyticsData[index + 1]
                  const viewsGrowth = previousItem ? getGrowthPercentage(item.views, previousItem.views) : 0
                  const clicksGrowth = previousItem ? getGrowthPercentage(item.clicks, previousItem.clicks) : 0

                  return (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-800">{formatDate(item.date)}</h4>
                        <div className="flex gap-2">
                          {viewsGrowth !== 0 && (
                            <span className={`text-xs ${getGrowthColor(viewsGrowth)}`}>
                              {viewsGrowth > 0 ? "+" : ""}
                              {viewsGrowth}%
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-sm">
                        <div className="text-center">
                          <p className="text-gray-500">Views</p>
                          <p className="font-semibold text-blue-600">{item.views}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-500">Cliques</p>
                          <p className="font-semibold text-green-600">{item.clicks}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-500">Favoritos</p>
                          <p className="font-semibold text-red-600">{item.favorites}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-gray-500">Buscas</p>
                          <p className="font-semibold text-purple-600">{item.searches}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Sem dados ainda</h3>
                <p className="text-gray-600">
                  Os dados de analytics aparecerão aqui conforme sua loja receber visualizações
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dicas para Melhorar */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>💡 Dicas para Melhorar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-blue-600">📸</span>
                <p>
                  <strong>Adicione mais fotos:</strong> Lojas com mais imagens recebem 40% mais visualizações
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-600">📝</span>
                <p>
                  <strong>Complete sua descrição:</strong> Descrições detalhadas aumentam a taxa de cliques
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-600">⭐</span>
                <p>
                  <strong>Upgrade seu plano:</strong> Planos premium aparecem primeiro nas buscas
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-red-600">📱</span>
                <p>
                  <strong>Redes sociais:</strong> Adicione Instagram e Facebook para mais engajamento
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
