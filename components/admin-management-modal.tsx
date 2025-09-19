"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Plus, Trash2, Shield, DollarSign, Users, Store, Eye, CheckCircle, XCircle, Crown } from "lucide-react"

interface Admin {
  id: number
  username: string
  email: string
  role: string
  permissions: string[]
  status: "active" | "inactive"
  createdAt: string
  lastLogin?: string
  createdBy: string
}

interface AdminManagementModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentAdmin: any
}

const PERMISSION_LEVELS = {
  full_access: {
    name: "Acesso Completo",
    description: "Acesso total ao sistema, incluindo gerenciamento de administradores",
    permissions: ["stores", "users", "financial", "alerts", "reports", "admin_management"],
    color: "bg-purple-100 text-purple-800",
    icon: Crown,
  },
  financial_only: {
    name: "Somente Financeiro",
    description: "Acesso apenas a dados financeiros, pagamentos e relatórios",
    permissions: ["financial", "reports"],
    color: "bg-green-100 text-green-800",
    icon: DollarSign,
  },
  marketing_users: {
    name: "Marketing/Usuários",
    description: "Acesso a dados de usuários, estatísticas e campanhas",
    permissions: ["users", "reports"],
    color: "bg-blue-100 text-blue-800",
    icon: Users,
  },
  store_management: {
    name: "Gestão de Lojas",
    description: "Gerenciamento de lojas, ativação/desativação e suporte",
    permissions: ["stores", "alerts"],
    color: "bg-orange-100 text-orange-800",
    icon: Store,
  },
  read_only: {
    name: "Somente Leitura",
    description: "Visualização de dados sem permissão para alterações",
    permissions: ["view_only"],
    color: "bg-gray-100 text-gray-800",
    icon: Eye,
  },
}

// Mock data - em produção viria do Supabase
const mockAdmins: Admin[] = [
  {
    id: 1,
    username: "admin.villa",
    email: "admin@villabranca.com",
    role: "super_admin",
    permissions: ["stores", "users", "financial", "alerts", "reports", "admin_management"],
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    lastLogin: "2024-12-20T10:30:00Z",
    createdBy: "Sistema",
  },
  {
    id: 2,
    username: "financeiro.villa",
    email: "financeiro@villabranca.com",
    role: "admin",
    permissions: ["financial", "reports"],
    status: "active",
    createdAt: "2024-06-15T00:00:00Z",
    lastLogin: "2024-12-19T14:20:00Z",
    createdBy: "admin.villa",
  },
  {
    id: 3,
    username: "marketing.villa",
    email: "marketing@villabranca.com",
    role: "admin",
    permissions: ["users", "reports"],
    status: "active",
    createdAt: "2024-08-10T00:00:00Z",
    lastLogin: "2024-12-18T09:15:00Z",
    createdBy: "admin.villa",
  },
]

export function AdminManagementModal({ open, onOpenChange, currentAdmin }: AdminManagementModalProps) {
  const [admins, setAdmins] = useState<Admin[]>(mockAdmins)
  const [isAddingAdmin, setIsAddingAdmin] = useState(false)
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null)
  const [newAdmin, setNewAdmin] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    permissionLevel: "",
  })

  const handleAddAdmin = () => {
    if (!newAdmin.username || !newAdmin.email || !newAdmin.password || !newAdmin.permissionLevel) {
      alert("Preencha todos os campos obrigatórios")
      return
    }

    if (newAdmin.password !== newAdmin.confirmPassword) {
      alert("As senhas não coincidem")
      return
    }

    if (admins.some((admin) => admin.username === newAdmin.username || admin.email === newAdmin.email)) {
      alert("Usuário ou email já existe")
      return
    }

    const permissionLevel = PERMISSION_LEVELS[newAdmin.permissionLevel as keyof typeof PERMISSION_LEVELS]

    const admin: Admin = {
      id: Date.now(),
      username: newAdmin.username,
      email: newAdmin.email,
      role: newAdmin.permissionLevel === "full_access" ? "super_admin" : "admin",
      permissions: permissionLevel.permissions,
      status: "active",
      createdAt: new Date().toISOString(),
      createdBy: currentAdmin.username,
    }

    setAdmins([...admins, admin])
    setNewAdmin({ username: "", email: "", password: "", confirmPassword: "", permissionLevel: "" })
    setIsAddingAdmin(false)

    alert("✅ Administrador adicionado com sucesso!")
  }

  const handleRemoveAdmin = (adminId: number) => {
    const adminToRemove = admins.find((a) => a.id === adminId)

    if (adminToRemove?.username === currentAdmin.username) {
      alert("❌ Você não pode remover sua própria conta")
      return
    }

    if (adminToRemove?.role === "super_admin" && currentAdmin.role !== "super_admin") {
      alert("❌ Apenas Super Admins podem remover outros Super Admins")
      return
    }

    if (confirm(`Tem certeza que deseja remover o administrador "${adminToRemove?.username}"?`)) {
      setAdmins(admins.filter((a) => a.id !== adminId))
      alert("✅ Administrador removido com sucesso!")
    }
  }

  const handleToggleStatus = (adminId: number) => {
    const adminToToggle = admins.find((a) => a.id === adminId)

    if (adminToToggle?.username === currentAdmin.username) {
      alert("❌ Você não pode desativar sua própria conta")
      return
    }

    setAdmins(
      admins.map((admin) =>
        admin.id === adminId ? { ...admin, status: admin.status === "active" ? "inactive" : "active" } : admin,
      ),
    )
  }

  const getPermissionLevelInfo = (permissions: string[]) => {
    for (const [key, level] of Object.entries(PERMISSION_LEVELS)) {
      if (JSON.stringify(level.permissions.sort()) === JSON.stringify(permissions.sort())) {
        return level
      }
    }
    return {
      name: "Personalizado",
      description: "Permissões personalizadas",
      color: "bg-gray-100 text-gray-800",
      icon: Shield,
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("pt-BR")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Gerenciamento de Administradores
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="list" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">Lista de Administradores</TabsTrigger>
            <TabsTrigger value="permissions">Níveis de Permissão</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">Administradores Ativos</h3>
                <p className="text-sm text-gray-600">Gerencie os administradores do sistema</p>
              </div>
              <Button onClick={() => setIsAddingAdmin(true)} className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Adicionar Administrador
              </Button>
            </div>

            {isAddingAdmin && (
              <Card className="border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-lg">Novo Administrador</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="username">Nome de Usuário *</Label>
                      <Input
                        id="username"
                        value={newAdmin.username}
                        onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
                        placeholder="ex: marketing.villa"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newAdmin.email}
                        onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                        placeholder="ex: marketing@villabranca.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="password">Senha *</Label>
                      <Input
                        id="password"
                        type="password"
                        value={newAdmin.password}
                        onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                        placeholder="Senha segura"
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirmar Senha *</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={newAdmin.confirmPassword}
                        onChange={(e) => setNewAdmin({ ...newAdmin, confirmPassword: e.target.value })}
                        placeholder="Confirme a senha"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="permissionLevel">Nível de Permissão *</Label>
                    <Select
                      value={newAdmin.permissionLevel}
                      onValueChange={(value) => setNewAdmin({ ...newAdmin, permissionLevel: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o nível de acesso" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(PERMISSION_LEVELS).map(([key, level]) => (
                          <SelectItem key={key} value={key}>
                            <div className="flex items-center gap-2">
                              <level.icon className="w-4 h-4" />
                              {level.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {newAdmin.permissionLevel && (
                      <p className="text-sm text-gray-600 mt-1">
                        {PERMISSION_LEVELS[newAdmin.permissionLevel as keyof typeof PERMISSION_LEVELS].description}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleAddAdmin}>Adicionar Administrador</Button>
                    <Button variant="outline" onClick={() => setIsAddingAdmin(false)}>
                      Cancelar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="space-y-3">
              {admins.map((admin) => {
                const permissionInfo = getPermissionLevelInfo(admin.permissions)
                const IconComponent = permissionInfo.icon

                return (
                  <Card key={admin.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <User className="w-6 h-6 text-white" />
                          </div>

                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-gray-800">{admin.username}</h4>
                              {admin.role === "super_admin" && (
                                <Badge className="bg-purple-100 text-purple-800">
                                  <Crown className="w-3 h-3 mr-1" />
                                  Super Admin
                                </Badge>
                              )}
                              <Badge
                                className={
                                  admin.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                }
                              >
                                {admin.status === "active" ? (
                                  <>
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Ativo
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-3 h-3 mr-1" />
                                    Inativo
                                  </>
                                )}
                              </Badge>
                            </div>

                            <p className="text-sm text-gray-600">{admin.email}</p>

                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span>Criado em: {formatDate(admin.createdAt)}</span>
                              {admin.lastLogin && <span>Último login: {formatDate(admin.lastLogin)}</span>}
                              <span>Criado por: {admin.createdBy}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Badge className={permissionInfo.color}>
                            <IconComponent className="w-3 h-3 mr-1" />
                            {permissionInfo.name}
                          </Badge>

                          {admin.username !== currentAdmin.username && (
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" onClick={() => handleToggleStatus(admin.id)}>
                                {admin.status === "active" ? (
                                  <>
                                    <XCircle className="w-4 h-4 mr-1" />
                                    Desativar
                                  </>
                                ) : (
                                  <>
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    Ativar
                                  </>
                                )}
                              </Button>

                              <Button variant="destructive" size="sm" onClick={() => handleRemoveAdmin(admin.id)}>
                                <Trash2 className="w-4 h-4 mr-1" />
                                Remover
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="permissions" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Níveis de Permissão Disponíveis</h3>
              <p className="text-sm text-gray-600 mb-4">
                Entenda os diferentes níveis de acesso e suas funcionalidades
              </p>
            </div>

            <div className="grid gap-4">
              {Object.entries(PERMISSION_LEVELS).map(([key, level]) => {
                const IconComponent = level.icon

                return (
                  <Card key={key} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold text-gray-800">{level.name}</h4>
                            <Badge className={level.color}>{level.permissions.length} permissões</Badge>
                          </div>

                          <p className="text-sm text-gray-600 mb-3">{level.description}</p>

                          <div className="flex flex-wrap gap-2">
                            {level.permissions.map((permission) => {
                              const permissionNames: Record<string, string> = {
                                stores: "Gerenciar Lojas",
                                users: "Gerenciar Usuários",
                                financial: "Dados Financeiros",
                                alerts: "Enviar Alertas",
                                reports: "Relatórios",
                                admin_management: "Gerenciar Admins",
                                view_only: "Somente Visualização",
                              }

                              return (
                                <Badge key={permission} variant="outline" className="text-xs">
                                  {permissionNames[permission] || permission}
                                </Badge>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
