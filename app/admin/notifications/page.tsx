"use client"

import { useState, useEffect } from "react"
import {
  ArrowLeft,
  Bell,
  Mail,
  MessageCircle,
  Send,
  Clock,
  CheckCircle,
  AlertTriangle,
  Copy,
  Check,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Templates de mensagem
const messageTemplates = {
  paymentOverdue: {
    email: {
      subject: "🚨 Plano Desabilitado - Connect Villa Branca",
      body: `Prezado(a) parceiro(a),

Informamos que seu plano no Connect Villa Branca está temporariamente DESABILITADO devido ao atraso no pagamento.

📍 Sua loja não está mais aparecendo nas buscas dos clientes.

Para reativar sua loja e continuar recebendo clientes:
• Acesse seu painel em: https://connectvillabranca.com/merchant/dashboard
• Regularize seu pagamento
• Sua loja voltará a aparecer nas buscas automaticamente

💡 Quanto mais rápido regularizar, menos vendas você perde!

Dúvidas? Entre em contato conosco pelo WhatsApp: (12) 99999-9999

Atenciosamente,
Equipe Connect Villa Branca`,
    },
    whatsapp: `🚨 *ATENÇÃO - Connect Villa Branca*

Olá! Seu plano está temporariamente *DESABILITADO* devido ao atraso no pagamento.

❌ Sua loja não aparece mais nas buscas
💰 Você está perdendo vendas agora mesmo!

Para reativar:
✅ Acesse seu painel
✅ Regularize o pagamento  
✅ Sua loja volta às buscas na hora

🔗 Link: https://connectvillabranca.com/merchant/dashboard

⚡ *Reative hoje e não perca mais clientes!*

Precisa de ajuda? Responda esta mensagem!`,
  },
  paymentReminder: {
    email: {
      subject: "⚠️ Lembrete de Pagamento - Connect Villa Branca",
      body: `Olá!

Este é um lembrete amigável sobre o vencimento do seu plano no Connect Villa Branca.

📅 Vencimento: [DATA]
💳 Valor: [VALOR]

Para evitar a interrupção do serviço:
• Acesse seu painel e efetue o pagamento
• Mantenha sua loja sempre visível para os clientes

Link do painel: https://connectvillabranca.com/merchant/dashboard

Obrigado por fazer parte da nossa comunidade!

Equipe Connect Villa Branca`,
    },
    whatsapp: `⚠️ *Lembrete de Pagamento*

Oi! Seu plano vence em breve:

📅 Vencimento: [DATA]
💳 Valor: [VALOR]

Para não perder vendas:
✅ Pague antes do vencimento
✅ Mantenha sua loja ativa

🔗 Pagar agora: https://connectvillabranca.com/merchant/dashboard

Obrigado! 😊`,
  },
}

// Dados mockados
const stores = [
  {
    id: 1,
    name: "Padaria Central",
    owner: "João Silva",
    email: "joao@padariacentral.com",
    phone: "(12) 99999-0001",
    plan: "gold",
    paymentStatus: "overdue",
    daysOverdue: 5,
  },
  {
    id: 2,
    name: "Farmácia Saúde",
    owner: "Maria Santos",
    email: "maria@farmaciasaude.com",
    phone: "(12) 99999-0002",
    plan: "silver",
    paymentStatus: "pending",
    daysOverdue: 0,
  },
  {
    id: 3,
    name: "Restaurante Villa",
    owner: "Carlos Oliveira",
    email: "carlos@villa.com",
    phone: "(12) 99999-0003",
    plan: "gold",
    paymentStatus: "overdue",
    daysOverdue: 12,
  },
]

export default function NotificationsPage() {
  const [selectedStores, setSelectedStores] = useState<number[]>([])
  const [messageType, setMessageType] = useState<"paymentOverdue" | "paymentReminder">("paymentOverdue")
  const [notificationMethod, setNotificationMethod] = useState<"email" | "whatsapp" | "both">("email")
  const [customMessage, setCustomMessage] = useState("")
  const [useCustomMessage, setUseCustomMessage] = useState(false)
  const [copiedMessage, setCopiedMessage] = useState(false)
  const [sentNotifications, setSentNotifications] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    // Verificar autenticação admin
    const adminToken = localStorage.getItem("admin_token")
    if (!adminToken) {
      router.push("/admin/login")
    }
  }, [router])

  const getCurrentTemplate = () => {
    if (useCustomMessage) return customMessage

    const template = messageTemplates[messageType]
    if (notificationMethod === "email") {
      return `${template.email.subject}\n\n${template.email.body}`
    } else {
      return template.whatsapp
    }
  }

  const copyMessage = () => {
    navigator.clipboard.writeText(getCurrentTemplate())
    setCopiedMessage(true)
    setTimeout(() => setCopiedMessage(false), 2000)
  }

  const toggleStoreSelection = (storeId: number) => {
    setSelectedStores((prev) => (prev.includes(storeId) ? prev.filter((id) => id !== storeId) : [...prev, storeId]))
  }

  const selectAllOverdue = () => {
    const overdueStores = stores.filter((s) => s.paymentStatus === "overdue").map((s) => s.id)
    setSelectedStores(overdueStores)
  }

  const sendNotifications = () => {
    const newNotifications = selectedStores.map((storeId) => {
      const store = stores.find((s) => s.id === storeId)
      return {
        id: Date.now() + storeId,
        storeId,
        storeName: store?.name || "",
        storeOwner: store?.owner || "",
        method: notificationMethod,
        type: messageType,
        message: getCurrentTemplate(),
        sentAt: new Date().toISOString(),
        status: "sent",
      }
    })

    setSentNotifications((prev) => [...prev, ...newNotifications])
    setSelectedStores([])

    // Simular envio
    console.log("Sending notifications:", newNotifications)
    alert(`✅ ${newNotifications.length} notificação(ões) enviada(s) com sucesso!`)
  }

  const getPaymentBadge = (paymentStatus: string, daysOverdue?: number) => {
    if (paymentStatus === "overdue") {
      return (
        <Badge className="bg-red-100 text-red-800">
          <AlertTriangle className="w-3 h-3 mr-1" />
          {daysOverdue} dias em atraso
        </Badge>
      )
    } else if (paymentStatus === "pending") {
      return (
        <Badge className="bg-yellow-100 text-yellow-800">
          <Clock className="w-3 h-3 mr-1" />
          Vence em breve
        </Badge>
      )
    }
    return <Badge className="bg-green-100 text-green-800">Em dia</Badge>
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/dashboard">
            <Button variant="ghost" size="sm" className="p-1">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Bell className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold text-slate-800">Central de Notificações</h1>
          </div>
        </div>
      </header>

      <main className="p-6">
        <Tabs defaultValue="send" className="space-y-6">
          <TabsList>
            <TabsTrigger value="send">Enviar Alertas</TabsTrigger>
            <TabsTrigger value="history">Histórico</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>

          {/* Enviar Alertas */}
          <TabsContent value="send" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Configuração */}
              <div className="lg:col-span-2 space-y-6">
                {/* Seleção de Lojas */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Selecionar Lojas ({selectedStores.length})</span>
                      <Button variant="outline" size="sm" onClick={selectAllOverdue}>
                        <Users className="w-4 h-4 mr-2" />
                        Todas em Atraso
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {stores
                        .filter((s) => s.paymentStatus !== "paid")
                        .map((store) => (
                          <div
                            key={store.id}
                            className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50"
                          >
                            <input
                              type="checkbox"
                              checked={selectedStores.includes(store.id)}
                              onChange={() => toggleStoreSelection(store.id)}
                              className="rounded border-slate-300"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium">{store.name}</h4>
                              <p className="text-sm text-slate-600">{store.owner}</p>
                              <p className="text-xs text-slate-500">
                                {store.email} • {store.phone}
                              </p>
                            </div>
                            {getPaymentBadge(store.paymentStatus, store.daysOverdue)}
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Configurações da Mensagem */}
                <Card>
                  <CardHeader>
                    <CardTitle>Configurar Notificação</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Tipo de Mensagem */}
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Tipo de Alerta</label>
                      <Select value={messageType} onValueChange={(value: any) => setMessageType(value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="paymentOverdue">Pagamento em Atraso (Plano Desabilitado)</SelectItem>
                          <SelectItem value="paymentReminder">Lembrete de Vencimento</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Método de Envio */}
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Método de Envio</label>
                      <div className="flex gap-2">
                        <Button
                          variant={notificationMethod === "email" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setNotificationMethod("email")}
                        >
                          <Mail className="w-4 h-4 mr-2" />
                          Email
                        </Button>
                        <Button
                          variant={notificationMethod === "whatsapp" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setNotificationMethod("whatsapp")}
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          WhatsApp
                        </Button>
                        <Button
                          variant={notificationMethod === "both" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setNotificationMethod("both")}
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Ambos
                        </Button>
                      </div>
                    </div>

                    {/* Usar Mensagem Personalizada */}
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="customMessage"
                        checked={useCustomMessage}
                        onChange={(e) => setUseCustomMessage(e.target.checked)}
                        className="rounded border-slate-300"
                      />
                      <label htmlFor="customMessage" className="text-sm text-slate-700">
                        Usar mensagem personalizada
                      </label>
                    </div>

                    {/* Mensagem Personalizada */}
                    {useCustomMessage && (
                      <div>
                        <label className="text-sm font-medium text-slate-700 mb-2 block">Mensagem Personalizada</label>
                        <Textarea
                          value={customMessage}
                          onChange={(e) => setCustomMessage(e.target.value)}
                          placeholder="Digite sua mensagem personalizada..."
                          rows={6}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Preview e Ações */}
              <div className="space-y-6">
                {/* Preview */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Preview da Mensagem</CardTitle>
                      <Button variant="ghost" size="sm" onClick={copyMessage}>
                        {copiedMessage ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-slate-50 border rounded-lg p-3 text-sm whitespace-pre-wrap max-h-64 overflow-y-auto">
                      {getCurrentTemplate()}
                    </div>
                  </CardContent>
                </Card>

                {/* Resumo */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Resumo do Envio</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Lojas selecionadas:</span>
                      <span className="font-medium">{selectedStores.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Método:</span>
                      <span className="font-medium capitalize">{notificationMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-600">Tipo:</span>
                      <span className="font-medium text-xs">
                        {messageType === "paymentOverdue" ? "Atraso" : "Lembrete"}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Botão de Envio */}
                <Button onClick={sendNotifications} disabled={selectedStores.length === 0} className="w-full" size="lg">
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Notificações
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Histórico */}
          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico de Notificações</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sentNotifications.length > 0 ? (
                    sentNotifications
                      .sort((a, b) => new Date(b.sentAt).getTime() - new Date(a.sentAt).getTime())
                      .map((notification) => (
                        <div key={notification.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <h4 className="font-medium">{notification.storeName}</h4>
                              <Badge variant="outline">
                                {notification.method === "email" ? (
                                  <Mail className="w-3 h-3 mr-1" />
                                ) : notification.method === "whatsapp" ? (
                                  <MessageCircle className="w-3 h-3 mr-1" />
                                ) : (
                                  <Send className="w-3 h-3 mr-1" />
                                )}
                                {notification.method}
                              </Badge>
                              <Badge className="bg-green-100 text-green-800">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Enviado
                              </Badge>
                            </div>
                            <span className="text-xs text-slate-500">
                              {new Date(notification.sentAt).toLocaleString("pt-BR")}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600">Para: {notification.storeOwner}</p>
                          <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                            {notification.message.split("\n")[0]}
                          </p>
                        </div>
                      ))
                  ) : (
                    <div className="text-center py-12 text-slate-500">
                      <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Nenhuma notificação enviada ainda</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates */}
          <TabsContent value="templates" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Object.entries(messageTemplates).map(([key, template]) => (
                <Card key={key}>
                  <CardHeader>
                    <CardTitle className="capitalize">
                      {key === "paymentOverdue" ? "Pagamento em Atraso" : "Lembrete de Vencimento"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Template Email
                      </h4>
                      <div className="bg-slate-50 border rounded p-3 text-sm">
                        <p className="font-medium mb-2">{template.email.subject}</p>
                        <div className="whitespace-pre-wrap text-xs text-slate-600 max-h-32 overflow-y-auto">
                          {template.email.body}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        Template WhatsApp
                      </h4>
                      <div className="bg-slate-50 border rounded p-3 text-sm whitespace-pre-wrap max-h-32 overflow-y-auto">
                        {template.whatsapp}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
