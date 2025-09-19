// Utilitários para o sistema administrativo
export interface AdminUser {
  id: string
  name: string
  email: string
  role: "admin" | "user" | "merchant"
  status: "active" | "inactive" | "suspended"
  createdAt: string
  lastLogin?: string
}

export interface StoreData {
  id: string
  name: string
  category: string
  owner: string
  status: "active" | "inactive" | "pending"
  rating: number
  totalSales: number
  createdAt: string
}

export interface AdminStats {
  totalUsers: number
  totalStores: number
  totalSales: number
  activeUsers: number
  pendingStores: number
  monthlyGrowth: number
}

// Função para exportar dados para CSV
export function exportToCSV(data: any[], filename: string) {
  if (!data || data.length === 0) {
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
          // Escapar vírgulas e aspas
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
    link.setAttribute("download", `${filename}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

// Função para enviar relatório por email (simulada)
export async function sendReportByEmail(reportData: any, email: string) {
  // Simular delay de envio
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Simular sucesso/falha aleatória
  const success = Math.random() > 0.2 // 80% de chance de sucesso

  if (success) {
    return {
      success: true,
      message: `Relatório enviado com sucesso para ${email}`,
    }
  } else {
    return {
      success: false,
      message: "Erro ao enviar relatório. Tente novamente.",
    }
  }
}

// Função para formatar números
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("pt-BR").format(num)
}

// Função para formatar moeda
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

// Função para formatar data
export function formatDate(date: string | Date): string {
  try {
    const dateObj = new Date(date)
    if (isNaN(dateObj.getTime())) {
      return "Data inválida"
    }
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(dateObj)
  } catch (error) {
    return "Data inválida"
  }
}

// Dados simulados para o dashboard
export const mockUsers: AdminUser[] = [
  {
    id: "1",
    name: "João Silva",
    email: "joao@email.com",
    role: "user",
    status: "active",
    createdAt: "2024-01-15T10:30:00Z",
    lastLogin: "2024-01-20T14:22:00Z",
  },
  {
    id: "2",
    name: "Maria Santos",
    email: "maria@email.com",
    role: "merchant",
    status: "active",
    createdAt: "2024-01-10T09:15:00Z",
    lastLogin: "2024-01-19T16:45:00Z",
  },
  {
    id: "3",
    name: "Pedro Costa",
    email: "pedro@email.com",
    role: "user",
    status: "inactive",
    createdAt: "2024-01-05T11:20:00Z",
    lastLogin: "2024-01-18T13:30:00Z",
  },
]

export const mockStores: StoreData[] = [
  {
    id: "1",
    name: "Padaria do João",
    category: "Alimentação",
    owner: "João Silva",
    status: "active",
    rating: 4.5,
    totalSales: 15000,
    createdAt: "2024-01-10T08:00:00Z",
  },
  {
    id: "2",
    name: "Farmácia Central",
    category: "Saúde",
    owner: "Maria Santos",
    status: "active",
    rating: 4.8,
    totalSales: 25000,
    createdAt: "2024-01-08T10:30:00Z",
  },
  {
    id: "3",
    name: "Loja de Roupas Fashion",
    category: "Moda",
    owner: "Ana Costa",
    status: "pending",
    rating: 4.2,
    totalSales: 8000,
    createdAt: "2024-01-12T14:15:00Z",
  },
]

export const mockStats: AdminStats = {
  totalUsers: 1247,
  totalStores: 89,
  totalSales: 156780,
  activeUsers: 1089,
  pendingStores: 12,
  monthlyGrowth: 15.3,
}
