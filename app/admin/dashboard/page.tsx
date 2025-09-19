"use client"

import { useState, useEffect } from "react"
import {
  Store,
  DollarSign,
  Eye,
  EyeOff,
  Settings,
  LogOut,
  Search,
  CheckCircle,
  XCircle,
  Crown,
  Award,
  Shield,
  Bell,
  Mail,
  MessageCircle,
  Send,
  Clock,
  Copy,
  Check,
  AlertTriangle,
  Info,
  User,
  Download,
  Filter,
  BarChart3,
  Users,
  FileText,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"
import { StoreDetailsModal } from "@/components/store-details-modal"

// Dados mockados atualizados
const stores = [
  {
    id: 1,
    name: "Padaria Central",
    owner: "João Silva",
    email: "joao@padariacentral.com",
    phone: "(12) 3456-7890",
    plan: "gold",
    status: "active",
    planStatus: "active",
    monthlyRevenue: 2500.0,
    joinDate: "2024-01-15",
    lastPaymentDate: "2024-12-01",
    paymentDueDate: "2025-01-01",
    monthsWithoutPayment: 0,
    category: "Padaria",
  },
  {
    id: 2,
    name: "Farmácia Saúde",
    owner: "Maria Santos",
    email: "maria@farmaciasaude.com",
    phone: "(12) 3456-7891",
    plan: "silver",
    status: "active",
    planStatus: "active",
    monthlyRevenue: 1200.0,
    joinDate: "2024-02-20",
    lastPaymentDate: "2024-12-01",
    paymentDueDate: "2025-01-01",
    monthsWithoutPayment: 0,
    category: "Farmácia",
  },
  {
    id: 3,
    name: "Restaurante Villa",
    owner: "Carlos Oliveira",
    email: "carlos@villa.com",
    phone: "(12) 3456-7892",
    plan: "gold",
    status: "inactive",
    planStatus: "inactive",
    monthlyRevenue: 0,
    joinDate: "2024-03-10",
    lastPaymentDate: "2024-10-01",
    paymentDueDate: "2024-11-01",
    monthsWithoutPayment: 2,
    category: "Restaurante",
  },
  {
    id: 4,
    name: "Academia Fitness",
    owner: "Ana Costa",
    email: "ana@fitness.com",
    phone: "(12) 3456-7893",
    plan: "basic",
    status: "active",
    planStatus: "active",
    monthlyRevenue: 0,
    joinDate: "2024-04-05",
    lastPaymentDate: null,
    paymentDueDate: null,
    monthsWithoutPayment: 0,
    category: "Academia",
  },
  {
    id: 5,
    name: "Salão Beleza",
    owner: "Lucia Ferreira",
    email: "lucia@beleza.com",
    phone: "(12) 3456-7894",
    plan: "silver",
    status: "active",
    planStatus: "pending",
    monthlyRevenue: 900.0,
    joinDate: "2024-05-12",
    lastPaymentDate: "2024-11-15",
    paymentDueDate: "2024-12-15",
    monthsWithoutPayment: 1,
    category: "Beleza",
  },
]

// Dados expandidos de usuários
const users = [
  {
    id: 1,
    name: "Pedro Almeida",
    email: "pedro@email.com",
    phone: "(12) 99999-0001",
    joinDate: "2024-01-10",
    status: "active",
    type: "user",
    lastActivity: "2024-12-20",
    favoriteStores: 3,
    totalOrders: 12,
  },
  {
    id: 2,
    name: "Fernanda Lima",
    email: "fernanda@email.com",
    phone: "(12) 99999-0002",
    joinDate: "2024-02-15",
    status: "active",
    type: "user",
    lastActivity: "2024-12-19",
    favoriteStores: 5,
    totalOrders: 8,
  },
  {
    id: 3,
    name: "Roberto Santos",
    email: "roberto@email.com",
    phone: "(12) 99999-0003",
    joinDate: "2024-03-20",
    status: "active",
    type: "user",
    lastActivity: "2024-12-18",
    favoriteStores: 2,
    totalOrders: 15,
  },
  {
    id: 4,
    name: "Carla Mendes",
    email: "carla@email.com",
    phone: "(12) 99999-0004",
    joinDate: "2024-04-12",
    status: "active",
    type: "user",
    lastActivity: "2024-12-17",
    favoriteStores: 7,
    totalOrders: 6,
  },
  {
    id: 5,
    name: "Lucas Oliveira",
    email: "lucas@email.com",
    phone: "(12) 99999-0005",
    joinDate: "2024-05-08",
    status: "active",
    type: "user",
    lastActivity: "2024-12-16",
    favoriteStores: 1,
    totalOrders: 20,
  },
  {
    id: 6,
    name: "Amanda Silva",
    email: "amanda@email.com",
    phone: "(12) 99999-0006",
    joinDate: "2024-06-25",
    status: "active",
    type: "user",
    lastActivity: "2024-12-15",
    favoriteStores: 4,
    totalOrders: 9,
  },
]

const alertHistory = [
  {
    id: 1,
    storeId: 3,
    storeName: "Restaurante Villa",
    type: "email",
    message: "Seu plano está desabilitado devido ao atraso no pagamento...",
    sentAt: "2024-12-20T10:30:00",
    monthsWithoutPayment: 2,
    status: "sent",
  },
  {
    id: 2,
    storeId: 5,
    storeName: "Salão Beleza",
    type: "whatsapp",
    message: "Olá! Seu plano no Connect Villa Branca está temporariamente desabilitado...",
    sentAt: "2024-12-19T15:45:00",
    monthsWithoutPayment: 1,
    status: "sent",
  },
]

// Funções utilitárias locais
const exportToCSV = (data: any[], filename: string) => {
  if (data.length === 0) {
    alert("Nenhum dado para exportar")
    return
  }

  const headers = Object.keys(data[0])
  const csvContent = [
    headers.join(","),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header]
          if (typeof value === "string" && (value.includes(",") || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`
          }
          return value
        })
        .join(","),
    ),
  ].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", filename)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

const sendReportByEmail = async (reportData: any) => {
  await new Promise((resolve) => setTimeout(resolve, 2000))
  return { success: Math.random() > 0.1 }
}

function AdminDashboardContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [planFilter, setPlanFilter] = useState("all")
  const [planStatusFilter, setPlanStatusFilter] = useState("all")
  const [selectedStores, setSelectedStores] = useState<number[]>([])
  const [alertType, setAlertType] = useState<"email" | "whatsapp">("email")
  const [sentAlerts, setSentAlerts] = useState<any[]>([])
  const [copiedMessage, setCopiedMessage] = useState(false)
  const [alertDateFilter, setAlertDateFilter] = useState("all")
  const [alertMonthsFilter, setAlertMonthsFilter] = useState("all")
  const [adminUser, setAdminUser] = useState<any>(null)
  const [loginTime, setLoginTime] = useState("")
  const [adminManagementOpen, setAdminManagementOpen] = useState(false)

  // Estados para usuários
  const [userSearchQuery, setUserSearchQuery] = useState("")
  const [userDateFilter, setUserDateFilter] = useState("all")
  const [selectedUsers, setSelectedUsers] = useState<number[]>([])

  // Estados para modal de detalhes da loja
  const [selectedStore, setSelectedStore] = useState<any>(null)
  const [storeModalOpen, setStoreModalOpen] = useState(false)

  // Estados para relatórios
  const [sendingReport, setSendingReport] = useState(false)

  const [isAuthChecking, setIsAuthChecking] = useState(true)

  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      if (typeof window === "undefined") return

      const token = localStorage.getItem("admin_token")
      const userData = localStorage.getItem("admin_user_data")

      if (!token || !userData) {
        router.push("/admin/login")
        return
      }

      try {
        const user = JSON.parse(userData)
        setAdminUser(user)

        const loginTimeStored = localStorage.getItem("admin_login_time")
        if (loginTimeStored) {
          const loginDate = new Date(loginTimeStored)
          setLoginTime(loginDate.toLocaleString("pt-BR"))
        }

        setIsAuthChecking(false)
      } catch (error) {
        console.error("Auth error:", error)
        localStorage.clear()
        router.push("/admin/login")
      }
    }

    checkAuth()
  }, [router])

  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando autenticação...</p>
        </div>
      </div>
    )
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_token")
    localStorage.removeItem("admin_user_data")
    localStorage.removeItem("admin_login_time")
    document.cookie = "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    document.cookie = "admin_user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    router.push("/admin/login")
  }

  const toggleStoreStatus = (storeId: number) => {
    console.log(`Toggle store ${storeId} status`)
  }

  const sendAlert = (storeIds: number[], type: "email" | "whatsapp", message: string) => {
    const newAlerts = storeIds.map((storeId) => {
      const store = stores.find((s) => s.id === storeId)
      return {
        id: Date.now() + storeId,
        storeId,
        storeName: store?.name || "",
        type,
        message,
        sentAt: new Date().toISOString(),
        monthsWithoutPayment: store?.monthsWithoutPayment || 0,
        status: "sent",
      }
    })

    setSentAlerts((prev) => [...prev, ...newAlerts])
    setSelectedStores([])
    console.log(`Sending ${type} alerts to stores:`, storeIds, message)
  }

  const getDefaultMessage = (type: "email" | "whatsapp") => {
    if (type === "email") {
      return `Prezado(a) parceiro(a),

Informamos que seu plano no Connect Villa Branca está temporariamente INATIVO devido ao atraso no pagamento.

Para reativar sua loja e continuar recebendo clientes:
• Acesse seu painel em: https://connectvillabranca.com/merchant/dashboard
• Regularize seu pagamento
• Sua loja voltará a aparecer nas buscas automaticamente

Dúvidas? Entre em contato conosco.

Atenciosamente,
Equipe Connect Villa Branca`
    } else {
      return `🚨 *ATENÇÃO - Connect Villa Branca*

Olá! Seu plano está temporariamente *INATIVO* devido ao atraso no pagamento.

Para reativar:
✅ Acesse seu painel
✅ Regularize o pagamento
✅ Sua loja voltará às buscas

Link: https://connectvillabranca.com/merchant/dashboard

Precisa de ajuda? Responda esta mensagem!`
    }
  }

  const copyMessage = (message: string) => {
    navigator.clipboard.writeText(message)
    setCopiedMessage(true)
    setTimeout(() => setCopiedMessage(false), 2000)
  }

  const toggleStoreSelection = (storeId: number) => {
    setSelectedStores((prev) => (prev.includes(storeId) ? prev.filter((id) => id !== storeId) : [...prev, storeId]))
  }

  const selectAllInactiveStores = () => {
    const inactiveStores = stores
      .filter((s) => s.planStatus === "inactive" || s.planStatus === "pending")
      .map((s) => s.id)
    setSelectedStores(inactiveStores)
  }

  // Funções para usuários
  const toggleUserSelection = (userId: number) => {
    setSelectedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

  const selectAllUsers = () => {
    const allUserIds = filteredUsers.map((u) => u.id)
    setSelectedUsers(allUserIds)
  }

  const exportUsersData = () => {
    const selectedUsersData = users.filter((u) => selectedUsers.includes(u.id))
    const exportData = selectedUsersData.map((user) => ({
      ID: user.id,
      Nome: user.name,
      Email: user.email,
      Telefone: user.phone,
      "Data de Cadastro": new Date(user.joinDate).toLocaleDateString("pt-BR"),
      Status: user.status === "active" ? "Ativo" : "Inativo",
      "Última Atividade": new Date(user.lastActivity).toLocaleDateString("pt-BR"),
      "Lojas Favoritas": user.favoriteStores,
      "Total de Pedidos": user.totalOrders,
    }))

    exportToCSV(exportData, `usuarios_${new Date().toISOString().split("T")[0]}.csv`)
  }

  const sendMerchantReport = async () => {
    setSendingReport(true)

    const reportData = {
      type: "merchants" as const,
      data: stores,
      period: "monthly",
      adminEmail: adminUser?.email || "admin@villabranca.com",
    }

    const result = await sendReportByEmail(reportData)

    if (result.success) {
      alert("✅ Relatório enviado com sucesso para seu email!")
    } else {
      alert("❌ Erro ao enviar relatório. Tente novamente.")
    }

    setSendingReport(false)
  }

  const openStoreDetails = (store: any) => {
    setSelectedStore(store)
    setStoreModalOpen(true)
  }

  const filteredStores = stores.filter((store) => {
    const matchesSearch =
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.owner.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || store.status === statusFilter
    const matchesPlan = planFilter === "all" || store.plan === planFilter
    const matchesPlanStatus = planStatusFilter === "all" || store.planStatus === planStatusFilter

    return matchesSearch && matchesStatus && matchesPlan && matchesPlanStatus
  })

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(userSearchQuery.toLowerCase())

    let matchesDate = true
    if (userDateFilter !== "all") {
      const userDate = new Date(user.joinDate)
      const now = new Date()
      const daysDiff = Math.floor((now.getTime() - userDate.getTime()) / (1000 * 60 * 60 * 24))

      switch (userDateFilter) {
        case "week":
          matchesDate = daysDiff <= 7
          break
        case "month":
          matchesDate = daysDiff <= 30
          break
        case "3months":
          matchesDate = daysDiff <= 90
          break
        case "6months":
          matchesDate = daysDiff <= 180
          break
        case "year":
          matchesDate = daysDiff <= 365
          break
      }
    }

    return matchesSearch && matchesDate
  })

  const filteredAlerts = [...alertHistory, ...sentAlerts].filter((alert) => {
    const alertDate = new Date(alert.sentAt)
    const today = new Date()
    const daysDiff = Math.floor((today.getTime() - alertDate.getTime()) / (1000 * 60 * 60 * 24))

    const matchesDate =
      alertDateFilter === "all" ||
      (alertDateFilter === "today" && daysDiff === 0) ||
      (alertDateFilter === "week" && daysDiff <= 7) ||
      (alertDateFilter === "month" && daysDiff <= 30)

    const matchesMonths =
      alertMonthsFilter === "all" ||
      (alertMonthsFilter === "1" && alert.monthsWithoutPayment === 1) ||
      (alertMonthsFilter === "2" && alert.monthsWithoutPayment === 2) ||
      (alertMonthsFilter === "3+" && alert.monthsWithoutPayment >= 3)

    return matchesDate && matchesMonths
  })

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case "gold":
        return (
          <Badge className="bg-yellow-500 text-white">
            <Crown className="w-3 h-3 mr-1" />
            Ouro
          </Badge>
        )
      case "silver":
        return (
          <Badge className="bg-gray-400 text-white">
            <Award className="w-3 h-3 mr-1" />
            Prata
          </Badge>
        )
      default:
        return (
          <Badge className="bg-green-600 text-white">
            <Shield className="w-3 h-3 mr-1" />
            Básico
          </Badge>
        )
    }
  }

  const getStatusBadge = (status: string) => {
    return status === "active" ? (
      <Badge className="bg-green-100 text-green-800">
        <CheckCircle className="w-3 h-3 mr-1" />
        Ativa
      </Badge>
    ) : (
      <Badge className="bg-red-100 text-red-800">
        <XCircle className="w-3 h-3 mr-1" />
        Inativa
      </Badge>
    )
  }

  const getPlanStatusBadge = (planStatus: string, monthsWithoutPayment: number) => {
    switch (planStatus) {
      case "active":
        return (
          null
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            Pendente ({monthsWithoutPayment}m)
          </Badge>
        )
      case "inactive":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Inativo ({monthsWithoutPayment}m)
          </Badge>
        )
      default:
        return <Badge className="bg-gray-100 text-gray-800">N/A</Badge>
    }
  }

  // Estatísticas atualizadas
  const totalStores = stores.length
  const activeStores = stores.filter((s) => s.planStatus === "active").length
  const inactiveStores = stores.filter((s) => s.planStatus === "inactive").length
  const pendingStores = stores.filter((s) => s.planStatus === "pending").length
  const totalUsers = users.length
  const monthlyRevenue = stores.reduce((sum, store) => sum + store.monthlyRevenue, 0)
  const goldStores = stores.filter((s) => s.plan === "gold").length
  const silverStores = stores.filter((s) => s.plan === "silver").length
  const basicStores = stores.filter((s) => s.plan === "basic").length

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Painel Administrativo</h1>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <User className="w-4 h-4" />
                <span>
                  <strong>{adminUser.username}</strong> ({adminUser.role === "super_admin" ? "Super Admin" : "Admin"})
                </span>
                {loginTime && (
                  <>
                    <span>•</span>
                    <span>Login: {loginTime}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 bg-transparent"
              onClick={sendMerchantReport}
              disabled={sendingReport}
            >
              {sendingReport ? (
                <div className="w-4 h-4 border-2 border-slate-400/30 border-t-slate-400 rounded-full animate-spin" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
              Enviar Relatório
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 bg-transparent"
              onClick={() => setAdminManagementOpen(true)}
            >
              <Settings className="w-4 h-4" />
              Configurações
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="p-6">
        {/* Estatísticas Atualizadas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total de Lojas</p>
                  <p className="text-2xl font-bold text-slate-800">{totalStores}</p>
                </div>
                <Store className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Usuários Ativos</p>
                  <p className="text-2xl font-bold text-green-600">{totalUsers}</p>
                  <p className="text-xs text-slate-500">Cadastrados na plataforma</p>
                </div>
                <Users className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Planos Ativos</p>
                  <p className="text-2xl font-bold text-green-600">{activeStores}</p>
                  <p className="text-xs text-slate-500">Pagamentos em dia</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow bg-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Pendentes</p>
                  <p className="text-2xl font-bold text-yellow-600">{pendingStores}</p>
                  <p className="text-xs text-slate-500">1 mês sem pagar</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow bg-white">
            <CardContent className="hover:shadow-lg transition-shadow bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Receita Mensal</p>
                  <p className="text-2xl font-bold text-slate-800">
                    R$ {monthlyRevenue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-green-600">+8% este mês</p>
                </div>
                <DollarSign className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="stores" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white">
            <TabsTrigger value="stores">Gerenciar Lojas</TabsTrigger>
            <TabsTrigger value="users">Usuários</TabsTrigger>
            <TabsTrigger value="alerts">Alertas</TabsTrigger>
            <TabsTrigger value="analytics">Relatórios</TabsTrigger>
          </TabsList>

          {/* Gerenciar Lojas */}
          <TabsContent value="stores" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Gerenciamento de Lojas</CardTitle>

                {/* Filtros */}
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="relative flex-1 min-w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Buscar por nome da loja ou proprietário..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <Select value={planFilter} onValueChange={setPlanFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Plano" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos Planos</SelectItem>
                      <SelectItem value="gold">Ouro</SelectItem>
                      <SelectItem value="silver">Prata</SelectItem>
                      <SelectItem value="basic">Básico</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={planStatusFilter} onValueChange={setPlanStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Status Pagamento" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos Status</SelectItem>
                      <SelectItem value="active">Ativos</SelectItem>
                      <SelectItem value="pending">Pendentes</SelectItem>
                      <SelectItem value="inactive">Inativos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {filteredStores.map((store) => (
                    <div
                      key={store.id}
                      className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => openStoreDetails(store)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-slate-800 hover:text-blue-600 transition-colors">
                              {store.name}
                            </h3>
                            {getPlanBadge(store.plan)}
                            {getStatusBadge(store.status)}
                            {getPlanStatusBadge(store.planStatus, store.monthsWithoutPayment)}
                            <Badge variant="outline" className="text-xs">
                              <BarChart3 className="w-3 h-3 mr-1" />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  router.push(`/admin/statistics/${store.id}`)
                                }}
                                className="hover:text-teal-600 transition-colors"
                              >
                                Ver Estatísticas
                              </button>
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600">
                            <div>
                              <p>
                                <strong>Proprietário:</strong> {store.owner}
                              </p>
                              <p>
                                <strong>Email:</strong> {store.email}
                              </p>
                              <p>
                                <strong>Telefone:</strong> {store.phone}
                              </p>
                            </div>
                            <div>
                              <p>
                                <strong>Categoria:</strong> {store.category}
                              </p>
                              <p>
                                <strong>Data de Cadastro:</strong>{" "}
                                {new Date(store.joinDate).toLocaleDateString("pt-BR")}
                              </p>
                              <p>
                                <strong>Último Pagamento:</strong>{" "}
                                {store.lastPaymentDate
                                  ? new Date(store.lastPaymentDate).toLocaleDateString("pt-BR")
                                  : "Plano Gratuito"}
                              </p>
                            </div>
                            <div>
                              <p>
                                <strong>Receita Mensal:</strong> R${" "}
                                {store.monthlyRevenue.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                              </p>
                              {store.monthsWithoutPayment > 0 && (
                                <p className="text-red-600">
                                  <strong>Meses sem pagamento:</strong> {store.monthsWithoutPayment}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="bg-slate-100 px-3 py-2 rounded text-sm text-slate-600 flex items-center gap-2">
                            <Info className="w-4 h-4" />
                            Plano alterado pelo cliente
                          </div>

                          <Button
                            variant={store.status === "active" ? "destructive" : "default"}
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleStoreStatus(store.id)
                            }}
                          >
                            {store.status === "active" ? (
                              <>
                                <EyeOff className="w-4 h-4 mr-1" />
                                Desativar
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4 mr-1" />
                                Ativar
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Usuários Aprimorado */}
          <TabsContent value="users" className="space-y-6">
            <Card className="bg-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Usuários Cadastrados</CardTitle>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={exportUsersData}
                      disabled={selectedUsers.length === 0}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <Download className="w-4 h-4" />
                      Exportar CSV ({selectedUsers.length})
                    </Button>
                  </div>
                </div>

                {/* Filtros para Usuários */}
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="relative flex-1 min-w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Buscar por nome ou email..."
                      value={userSearchQuery}
                      onChange={(e) => setUserSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <Select value={userDateFilter} onValueChange={setUserDateFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Período de Cadastro" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos os períodos</SelectItem>
                      <SelectItem value="week">Última semana</SelectItem>
                      <SelectItem value="month">Último mês</SelectItem>
                      <SelectItem value="3months">Últimos 3 meses</SelectItem>
                      <SelectItem value="6months">Últimos 6 meses</SelectItem>
                      <SelectItem value="year">Último ano</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={selectAllUsers}
                    className="flex items-center gap-2 bg-transparent"
                  >
                    <Filter className="w-4 h-4" />
                    Selecionar Todos ({filteredUsers.length})
                  </Button>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <div
                      key={user.id}
                      className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user.id)}
                            onChange={() => toggleUserSelection(user.id)}
                            className="rounded border-slate-300"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-slate-800">{user.name}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 mt-2">
                              <div>
                                <p>
                                  <strong>Email:</strong> {user.email}
                                </p>
                                <p>
                                  <strong>Telefone:</strong> {user.phone}
                                </p>
                                <p>
                                  <strong>Cadastrado em:</strong> {new Date(user.joinDate).toLocaleDateString("pt-BR")}
                                </p>
                              </div>
                              <div>
                                <p>
                                  <strong>Última Atividade:</strong>{" "}
                                  {new Date(user.lastActivity).toLocaleDateString("pt-BR")}
                                </p>
                                <p>
                                  <strong>Lojas Favoritas:</strong> {user.favoriteStores}
                                </p>
                                <p>
                                  <strong>Total de Interações:</strong> {user.totalOrders}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Ativo
                          </Badge>
                          <Badge variant="outline">Usuário</Badge>
                        </div>
                      </div>
                    </div>
                  ))}

                  {filteredUsers.length === 0 && (
                    <div className="text-center py-8 text-slate-500">
                      <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Nenhum usuário encontrado com os filtros selecionados</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alertas */}
          <TabsContent value="alerts" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Painel de Envio */}
              <div className="lg:col-span-2">
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      Enviar Alertas de Pagamento
                    </CardTitle>
                    <p className="text-sm text-slate-600">
                      Notifique lojas com pagamentos em atraso para regularizar a situação
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Seleção de Lojas */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-sm font-medium text-slate-700">
                          Selecionar Lojas ({selectedStores.length} selecionadas)
                        </label>
                        <Button variant="outline" size="sm" onClick={selectAllInactiveStores}>
                          Selecionar Todas Inativas/Pendentes
                        </Button>
                      </div>

                      <div className="space-y-2 max-h-64 overflow-y-auto border rounded-lg p-3">
                        {stores
                          .filter((s) => s.planStatus === "inactive" || s.planStatus === "pending")
                          .map((store) => (
                            <div key={store.id} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded">
                              <input
                                type="checkbox"
                                checked={selectedStores.includes(store.id)}
                                onChange={() => toggleStoreSelection(store.id)}
                                className="rounded border-slate-300"
                              />
                              <div className="flex-1">
                                <p className="font-medium text-sm">{store.name}</p>
                                <p className="text-xs text-slate-600">
                                  {store.owner} • {store.email}
                                </p>
                              </div>
                              {getPlanStatusBadge(store.planStatus, store.monthsWithoutPayment)}
                            </div>
                          ))}
                      </div>
                    </div>

                    {/* Tipo de Alerta */}
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Tipo de Notificação</label>
                      <div className="flex gap-3">
                        <Button
                          variant={alertType === "email" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setAlertType("email")}
                          className="flex items-center gap-2"
                        >
                          <Mail className="w-4 h-4" />
                          Email
                        </Button>
                        <Button
                          variant={alertType === "whatsapp" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setAlertType("whatsapp")}
                          className="flex items-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          WhatsApp
                        </Button>
                      </div>
                    </div>

                    {/* Preview da Mensagem */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium text-slate-700">
                          Mensagem Padrão ({alertType === "email" ? "Email" : "WhatsApp"})
                        </label>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyMessage(getDefaultMessage(alertType))}
                          className="flex items-center gap-1"
                        >
                          {copiedMessage ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedMessage ? "Copiado!" : "Copiar"}
                        </Button>
                      </div>
                      <div className="bg-slate-50 border rounded-lg p-3 text-sm whitespace-pre-wrap max-h-48 overflow-y-auto">
                        {getDefaultMessage(alertType)}
                      </div>
                    </div>

                    {/* Botão de Envio */}
                    <div className="flex gap-3 pt-4">
                      <Button
                        onClick={() => sendAlert(selectedStores, alertType, getDefaultMessage(alertType))}
                        disabled={selectedStores.length === 0}
                        className="flex items-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Enviar para {selectedStores.length} loja{selectedStores.length !== 1 ? "s" : ""}
                      </Button>

                      <Button
                        variant="outline"
                        onClick={() => setSelectedStores([])}
                        disabled={selectedStores.length === 0}
                      >
                        Limpar Seleção
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Estatísticas de Alertas */}
              <div className="space-y-6">
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg">Resumo de Alertas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Lojas Inativas</span>
                      <span className="font-semibold text-red-600">
                        {stores.filter((s) => s.planStatus === "inactive").length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Pagamentos Pendentes</span>
                      <span className="font-semibold text-yellow-600">
                        {stores.filter((s) => s.planStatus === "pending").length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Alertas Enviados Hoje</span>
                      <span className="font-semibold text-blue-600">
                        {
                          filteredAlerts.filter((a) => new Date(a.sentAt).toDateString() === new Date().toDateString())
                            .length
                        }
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg">Ações Rápidas</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start bg-transparent"
                      onClick={() => {
                        const inactiveStores = stores.filter((s) => s.planStatus === "inactive").map((s) => s.id)
                        setSelectedStores(inactiveStores)
                        setAlertType("email")
                      }}
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Email para Todas Inativas
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full justify-start bg-transparent"
                      onClick={() => {
                        const pendingStores = stores.filter((s) => s.planStatus === "pending").map((s) => s.id)
                        setSelectedStores(pendingStores)
                        setAlertType("whatsapp")
                      }}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp para Pendentes
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Histórico de Alertas */}
            <Card className="bg-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Histórico de Alertas Enviados
                  </CardTitle>

                  <div className="flex gap-3">
                    <Select value={alertDateFilter} onValueChange={setAlertDateFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Período" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos os períodos</SelectItem>
                        <SelectItem value="today">Hoje</SelectItem>
                        <SelectItem value="week">Última semana</SelectItem>
                        <SelectItem value="month">Último mês</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={alertMonthsFilter} onValueChange={setAlertMonthsFilter}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Meses sem pagamento" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="1">1 mês sem pagamento</SelectItem>
                        <SelectItem value="2">2 meses sem pagamento</SelectItem>
                        <SelectItem value="3+">3+ meses sem pagamento</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredAlerts
                    .sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime())
                    .map((alert) => (
                      <div key={alert.id} className="border border-slate-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <h4 className="font-medium text-slate-800">{alert.storeName}</h4>
                            <Badge variant="outline" className="flex items-center gap-1">
                              {alert.type === "email" ? (
                                <Mail className="w-3 h-3" />
                              ) : (
                                <MessageCircle className="w-3 h-3" />
                              )}
                              {alert.type === "email" ? "Email" : "WhatsApp"}
                            </Badge>
                            <Badge className="bg-green-100 text-green-800">Enviado</Badge>
                            <Badge className="bg-orange-100 text-orange-800">
                              {alert.monthsWithoutPayment}m sem pagamento
                            </Badge>
                          </div>
                          <div className="text-right">
                            <span className="text-xs text-slate-500">
                              {new Date(alert.sentAt).toLocaleString("pt-BR")}
                            </span>
                            <p className="text-xs text-slate-400">
                              {Math.floor(
                                (new Date().getTime() - new Date(alert.sentAt).getTime()) / (1000 * 60 * 60 * 24),
                              )}{" "}
                              dias atrás
                            </p>
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 line-clamp-2">{alert.message}</p>
                      </div>
                    ))}

                  {filteredAlerts.length === 0 && (
                    <div className="text-center py-8 text-slate-500">
                      <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Nenhum alerta encontrado com os filtros selecionados</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Relatórios */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Distribuição de Planos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Plano Ouro</span>
                      <span className="font-semibold">{goldStores} lojas</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Plano Prata</span>
                      <span className="font-semibold">{silverStores} lojas</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Plano Básico</span>
                      <span className="font-semibold">{basicStores} lojas</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Status de Pagamentos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Ativos</span>
                      <span className="font-semibold text-green-600">{activeStores}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Pendentes (1 mês)</span>
                      <span className="font-semibold text-yellow-600">{pendingStores}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Inativos (2+ meses)</span>
                      <span className="font-semibold text-red-600">{inactiveStores}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Análise de Usuários</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Total de Usuários</span>
                      <span className="font-semibold text-blue-600">{totalUsers}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Usuários Ativos (7 dias)</span>
                      <span className="font-semibold text-green-600">
                        {
                          users.filter((u) => {
                            const daysDiff = Math.floor(
                              (new Date().getTime() - new Date(u.lastActivity).getTime()) / (1000 * 60 * 60 * 24),
                            )
                            return daysDiff <= 7
                          }).length
                        }
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Novos Usuários (30 dias)</span>
                      <span className="font-semibold text-purple-600">
                        {
                          users.filter((u) => {
                            const daysDiff = Math.floor(
                              (new Date().getTime() - new Date(u.joinDate).getTime()) / (1000 * 60 * 60 * 24),
                            )
                            return daysDiff <= 30
                          }).length
                        }
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Análise de Inadimplência</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Taxa de Inadimplência</span>
                      <span className="font-semibold text-red-600">
                        {(((inactiveStores + pendingStores) / totalStores) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Receita Perdida (Estimada)</span>
                      <span className="font-semibold text-red-600">
                        R$ {(inactiveStores * 150 + pendingStores * 100).toLocaleString("pt-BR")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Alertas Enviados (Mês)</span>
                      <span className="font-semibold text-blue-600">{alertHistory.length + sentAlerts.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* <AdminManagementModal open={adminManagementOpen} onOpenChange={setAdminManagementOpen} currentAdmin={adminUser} /> */}

      {/* Store Details Modal */}
      {selectedStore && (
        <StoreDetailsModal store={selectedStore} open={storeModalOpen} onOpenChange={setStoreModalOpen} />
      )}
    </div>
  )
}

export default function AdminDashboard() {
  return <AdminDashboardContent />
}
