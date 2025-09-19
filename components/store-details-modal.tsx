"use client"

import { useState } from "react"
import {
  X,
  Star,
  TrendingUp,
  Users,
  ShoppingBag,
  Calendar,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  MessageCircle,
  Eye,
  Clock,
  Target,
  Award,
  BarChart3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency, formatDate, formatNumber, exportToCSV } from "@/lib/admin-utils"

interface StoreDetailsModalProps {
  store: {
    id: string
    name: string
    category: string
    owner: string
    status: "active" | "inactive" | "pending"
    rating: number
    totalSales: number
    createdAt?: string
    joinDate?: string
  }
  isOpen: boolean
  onClose: () => void
}

export function StoreDetailsModal({ store, isOpen, onClose }: StoreDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "analytics" | "engagement">("overview")

  if (!isOpen || !store) return null

  const storeCreatedAt = store.createdAt || store.joinDate || new Date().toISOString()

  const detailedStats = {
    // Dados básicos
    monthlyRevenue: store.totalSales * 0.8,
    weeklyOrders: Math.floor(Math.random() * 50) + 20,
    averageOrderValue: store.totalSales / (Math.floor(Math.random() * 100) + 50),
    customerCount: Math.floor(Math.random() * 200) + 100,
    productCount: Math.floor(Math.random() * 50) + 10,
    reviewCount: Math.floor(Math.random() * 100) + 25,

    // Tempo como cliente
    clientSince: new Date(storeCreatedAt),
    daysAsClient: Math.floor((new Date().getTime() - new Date(storeCreatedAt).getTime()) / (1000 * 60 * 60 * 24)),

    // Engajamento WhatsApp
    whatsappClicksMonth: Math.floor(Math.random() * 150) + 50,
    whatsappClicksWeek: Math.floor(Math.random() * 40) + 10,
    whatsappConversionRate: (Math.random() * 15 + 5).toFixed(1), // 5-20%

    // Visualizações e buscas
    monthlyViews: Math.floor(Math.random() * 1000) + 500,
    weeklyViews: Math.floor(Math.random() * 250) + 100,
    searchAppearances: Math.floor(Math.random() * 300) + 150,
    profileViews: Math.floor(Math.random() * 200) + 80,

    // Performance
    averageResponseTime: Math.floor(Math.random() * 120) + 30, // minutos
    conversionRate: (Math.random() * 8 + 2).toFixed(1), // 2-10%
    returnCustomerRate: (Math.random() * 25 + 15).toFixed(1), // 15-40%

    // Avaliações
    fiveStarReviews: Math.floor(Math.random() * 80) + 60,
    fourStarReviews: Math.floor(Math.random() * 15) + 10,
    threeStarReviews: Math.floor(Math.random() * 8) + 2,
    twoStarReviews: Math.floor(Math.random() * 3) + 1,
    oneStarReviews: Math.floor(Math.random() * 2),
  }

  const monthlyData = Array.from({ length: 6 }, (_, i) => ({
    month: new Date(2024, i, 1).toLocaleDateString("pt-BR", { month: "short" }),
    revenue: Math.floor(Math.random() * 10000) + 5000,
    orders: Math.floor(Math.random() * 50) + 20,
    whatsappClicks: Math.floor(Math.random() * 80) + 30,
    views: Math.floor(Math.random() * 200) + 100,
  }))

  const topProducts = [
    {
      name: "Produto A",
      sales: Math.floor(Math.random() * 100) + 50,
      revenue: Math.floor(Math.random() * 5000) + 2000,
      views: Math.floor(Math.random() * 300) + 150,
    },
    {
      name: "Produto B",
      sales: Math.floor(Math.random() * 80) + 30,
      revenue: Math.floor(Math.random() * 4000) + 1500,
      views: Math.floor(Math.random() * 250) + 120,
    },
    {
      name: "Produto C",
      sales: Math.floor(Math.random() * 60) + 20,
      revenue: Math.floor(Math.random() * 3000) + 1000,
      views: Math.floor(Math.random() * 200) + 100,
    },
  ]

  const peakHours = [
    { hour: "09:00-10:00", activity: Math.floor(Math.random() * 20) + 10 },
    { hour: "12:00-13:00", activity: Math.floor(Math.random() * 35) + 25 },
    { hour: "18:00-19:00", activity: Math.floor(Math.random() * 40) + 30 },
    { hour: "20:00-21:00", activity: Math.floor(Math.random() * 30) + 20 },
  ]

  const customerOrigins = [
    { source: "Busca Direta", percentage: 35, count: Math.floor(detailedStats.customerCount * 0.35) },
    { source: "Redes Sociais", percentage: 28, count: Math.floor(detailedStats.customerCount * 0.28) },
    { source: "Indicação", percentage: 22, count: Math.floor(detailedStats.customerCount * 0.22) },
    { source: "WhatsApp", percentage: 15, count: Math.floor(detailedStats.customerCount * 0.15) },
  ]

  const handleExportData = () => {
    const exportData = [
      {
        "Nome da Loja": store.name,
        Categoria: store.category,
        Proprietário: store.owner,
        Status: store.status,
        Avaliação: store.rating,
        "Vendas Totais": formatCurrency(store.totalSales),
        "Receita Mensal": formatCurrency(detailedStats.monthlyRevenue),
        "Pedidos Semanais": detailedStats.weeklyOrders,
        "Valor Médio do Pedido": formatCurrency(detailedStats.averageOrderValue),
        "Total de Clientes": detailedStats.customerCount,
        "Total de Produtos": detailedStats.productCount,
        "Dias como Cliente": detailedStats.daysAsClient,
        "Cliques WhatsApp/Mês": detailedStats.whatsappClicksMonth,
        "Visualizações Mensais": detailedStats.monthlyViews,
        "Taxa de Conversão": `${detailedStats.conversionRate}%`,
        "Tempo Médio Resposta": `${detailedStats.averageResponseTime} min`,
        "Data de Criação": formatDate(storeCreatedAt), // Use validated date
      },
    ]

    exportToCSV(exportData, `loja-${store.name.toLowerCase().replace(/\s+/g, "-")}-detalhes`)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{store.name}</h2>
              <div className="flex items-center gap-3 mt-1">
                <Badge
                  className={
                    store.status === "active"
                      ? "bg-green-100 text-green-800"
                      : store.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                  }
                >
                  {store.status === "active" ? "Ativa" : store.status === "pending" ? "Pendente" : "Inativa"}
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">{store.rating}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  Cliente há {detailedStats.daysAsClient} dias
                </Badge>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="border-b">
          <div className="flex px-6">
            {[
              { id: "overview", label: "Visão Geral", icon: ShoppingBag },
              { id: "analytics", label: "Análises", icon: TrendingUp },
              { id: "engagement", label: "Engajamento", icon: MessageCircle },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Informações Básicas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Informações da Loja</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Categoria: {store.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Proprietário: {store.owner}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Cliente desde: {formatDate(storeCreatedAt)}</span>{" "}
                      {/* Use validated date */}
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Tempo como cliente: {detailedStats.daysAsClient} dias</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Telefone: (11) 9999-9999</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">Email: contato@{store.name.toLowerCase().replace(/\s+/g, "")}.com</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Estatísticas Rápidas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Vendas Totais:</span>
                      <span className="font-medium">{formatCurrency(store.totalSales)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Receita Mensal:</span>
                      <span className="font-medium">{formatCurrency(detailedStats.monthlyRevenue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Pedidos/Semana:</span>
                      <span className="font-medium">{detailedStats.weeklyOrders}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Ticket Médio:</span>
                      <span className="font-medium">{formatCurrency(detailedStats.averageOrderValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total de Clientes:</span>
                      <span className="font-medium">{formatNumber(detailedStats.customerCount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Taxa de Conversão:</span>
                      <span className="font-medium text-green-600">{detailedStats.conversionRate}%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Tempo Médio de Resposta:</span>
                      <span className="font-medium">{detailedStats.averageResponseTime} min</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Taxa de Retorno:</span>
                      <span className="font-medium text-blue-600">{detailedStats.returnCustomerRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Visualizações/Mês:</span>
                      <span className="font-medium">{formatNumber(detailedStats.monthlyViews)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Aparições em Busca:</span>
                      <span className="font-medium">{formatNumber(detailedStats.searchAppearances)}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Distribuição de Avaliações
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      { stars: 5, count: detailedStats.fiveStarReviews, color: "bg-green-500" },
                      { stars: 4, count: detailedStats.fourStarReviews, color: "bg-blue-500" },
                      { stars: 3, count: detailedStats.threeStarReviews, color: "bg-yellow-500" },
                      { stars: 2, count: detailedStats.twoStarReviews, color: "bg-orange-500" },
                      { stars: 1, count: detailedStats.oneStarReviews, color: "bg-red-500" },
                    ].map((review) => (
                      <div key={review.stars} className="flex items-center gap-3">
                        <span className="text-sm w-8">{review.stars}★</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${review.color}`}
                            style={{ width: `${(review.count / detailedStats.reviewCount) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-8">{review.count}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Receita dos Últimos 6 Meses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyData.map((data, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium capitalize">{data.month}</span>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(data.revenue)}</div>
                          <div className="text-sm text-gray-500">{data.orders} pedidos</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Produtos Mais Vendidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts.map((product, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-gray-500">
                            {product.sales} vendas • {product.views} visualizações
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(product.revenue)}</div>
                          <div className="text-sm text-gray-500">receita</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "engagement" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-green-600" />
                      WhatsApp
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Cliques este mês:</span>
                      <span className="font-medium text-green-600">{detailedStats.whatsappClicksMonth}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Cliques esta semana:</span>
                      <span className="font-medium">{detailedStats.whatsappClicksWeek}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Taxa de conversão:</span>
                      <span className="font-medium text-blue-600">{detailedStats.whatsappConversionRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Média diária:</span>
                      <span className="font-medium">{Math.floor(detailedStats.whatsappClicksMonth / 30)}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Eye className="w-5 h-5 text-blue-600" />
                      Visualizações
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Visualizações mensais:</span>
                      <span className="font-medium text-blue-600">{formatNumber(detailedStats.monthlyViews)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Visualizações semanais:</span>
                      <span className="font-medium">{formatNumber(detailedStats.weeklyViews)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Perfil visualizado:</span>
                      <span className="font-medium">{formatNumber(detailedStats.profileViews)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Média diária:</span>
                      <span className="font-medium">{Math.floor(detailedStats.monthlyViews / 30)}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Clock className="w-5 h-5 text-purple-600" />
                      Horários de Maior Movimento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {peakHours.map((hour, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{hour.hour}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-20 bg-gray-200 rounded-full h-2">
                              <div
                                className="h-2 bg-purple-500 rounded-full"
                                style={{ width: `${(hour.activity / 40) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{hour.activity}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-orange-600" />
                      Origem dos Clientes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {customerOrigins.map((origin, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{origin.source}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className="h-2 bg-orange-500 rounded-full"
                                style={{ width: `${origin.percentage}%` }}
                              />
                            </div>
                            <span className="text-sm text-gray-600">{origin.percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Histórico de Engajamento (6 meses)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyData.map((data, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium capitalize">{data.month}</span>
                        <div className="flex gap-6 text-sm">
                          <div className="text-center">
                            <div className="font-medium text-green-600">{data.whatsappClicks}</div>
                            <div className="text-gray-500">WhatsApp</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-blue-600">{data.views}</div>
                            <div className="text-gray-500">Visualizações</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-purple-600">{data.orders}</div>
                            <div className="text-gray-500">Pedidos</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <div className="flex items-center gap-2">
            <ExternalLink className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">ID da Loja: {store.id}</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleExportData}>
              Exportar Dados
            </Button>
            <Button onClick={onClose}>Fechar</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
