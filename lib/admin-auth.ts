// Sistema de autenticação exclusivo para administradores
export interface AdminUser {
  id: string
  username: string
  email: string
  role: "super_admin" | "admin"
  lastLogin: string
  createdAt: string
}

// Credenciais administrativas (em produção, isso viria de um banco seguro)
const ADMIN_CREDENTIALS = {
  "admin.villa": {
    password: "VB2024@Secure!",
    email: "admin@villabranca.com",
    role: "super_admin" as const,
    id: "admin_001",
  },
  "manager.villa": {
    password: "Manager2024#",
    email: "manager@villabranca.com",
    role: "admin" as const,
    id: "admin_002",
  },
}

export const authenticateAdmin = async (
  username: string,
  password: string,
): Promise<{
  success: boolean
  user?: AdminUser
  token?: string
  error?: string
}> => {
  // Simular delay de autenticação
  await new Promise((resolve) => setTimeout(resolve, 1500))

  const credentials = ADMIN_CREDENTIALS[username as keyof typeof ADMIN_CREDENTIALS]

  if (!credentials || credentials.password !== password) {
    return {
      success: false,
      error: "Credenciais administrativas inválidas",
    }
  }

  const token = `admin_${credentials.id}_${Date.now()}_${Math.random().toString(36).substr(2, 12)}`

  const user: AdminUser = {
    id: credentials.id,
    username,
    email: credentials.email,
    role: credentials.role,
    lastLogin: new Date().toISOString(),
    createdAt: "2024-01-01T00:00:00.000Z",
  }

  return {
    success: true,
    user,
    token,
  }
}

export const validateAdminToken = (token: string): boolean => {
  if (!token || !token.startsWith("admin_")) return false

  const parts = token.split("_")
  if (parts.length !== 4) return false

  const timestamp = Number.parseInt(parts[2])
  const now = Date.now()
  const maxAge = 24 * 60 * 60 * 1000 // 24 horas

  return now - timestamp < maxAge
}

export const getAdminFromToken = (token: string): AdminUser | null => {
  if (!validateAdminToken(token)) return null

  const adminData = localStorage.getItem("admin_user_data")
  if (!adminData) return null

  try {
    return JSON.parse(adminData)
  } catch {
    return null
  }
}

export const logoutAdmin = (): void => {
  localStorage.removeItem("admin_token")
  localStorage.removeItem("admin_user_data")
  localStorage.removeItem("admin_login_time")

  // Limpar cookies
  document.cookie = "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
  document.cookie = "admin_user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
}
