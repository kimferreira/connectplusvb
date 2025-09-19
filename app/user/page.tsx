"use client"

import { useState, useEffect } from "react"
import { User, Settings, Heart, Search, Store, LogOut, UserPlus, LogIn, Shield, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

export default function UserPage() {
  const [userData, setUserData] = useState<any>(null)
  const [userType, setUserType] = useState<string | null>(null)

  useEffect(() => {
    const storedUserData = localStorage.getItem("user_data")
    const storedUserType = localStorage.getItem("user_type")

    if (storedUserData) {
      setUserData(JSON.parse(storedUserData))
      setUserType(storedUserType)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user_data")
    localStorage.removeItem("user_type")
    setUserData(null)
    setUserType(null)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  // Se não estiver logado
  if (!userData) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
          <div className="flex items-center gap-3">
            <User className="w-6 h-6" />
            <h1 className="text-xl font-bold">Minha Conta</h1>
          </div>
        </header>

        <main className="p-4" role="main">
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-gray-400" />
              </div>
              <CardTitle className="text-xl">Bem-vindo!</CardTitle>
              <p className="text-gray-600">Faça login ou cadastre-se para acessar todas as funcionalidades</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Botões de Login */}
              <div className="space-y-3">
                <Link href="/auth/login" className="block">
                  <Button className="w-full hover:bg-green-700 h-12 bg-teal-400">
                    <LogIn className="w-5 h-5 mr-3" />
                    Entrar como Cliente
                  </Button>
                </Link>

                <Link href="/auth/merchant-login" className="block">
                  <Button variant="outline" className="w-full h-12 bg-transparent">
                    <Store className="w-5 h-5 mr-3" />
                    Entrar como Lojista
                  </Button>
                </Link>
              </div>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">ou</span>
                </div>
              </div>

              {/* Botões de Cadastro */}
              <div className="space-y-3">
                <Link href="/auth/register" className="block">
                  <Button variant="outline" className="w-full h-12 text-white bg-teal-400">
                    <UserPlus className="w-5 h-5 mr-3" />
                    Cadastrar como Cliente
                  </Button>
                </Link>

                <Link href="/auth/merchant-register" className="block">
                  <Button variant="outline" className="w-full h-12 text-white bg-teal-400">
                    <Store className="w-5 h-5 mr-3" />
                    Cadastrar Loja
                  </Button>
                </Link>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">Área Administrativa</span>
                </div>
                <p className="text-xs text-blue-700 mb-3">Acesso restrito para administradores do sistema</p>
                <Link href="/admin/login">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-blue-700 border-blue-300 hover:bg-blue-100 bg-transparent"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Login Admin
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>

        {/* Bottom Navigation */}
        <nav
          className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2"
          role="navigation"
          aria-label="Navegação principal"
        >
          <div className="flex justify-around">
            <Link href="/" className="flex flex-col items-center gap-1 p-2">
              <Home className="w-6 h-6 text-teal-400" />
              <span className="text-xs text-gray-500">Home</span>
            </Link>
            <Link href="/favorites" className="flex flex-col items-center gap-1 p-2">
              <Heart className="w-6 h-6 text-gray-500" />
              <span className="text-xs text-gray-500">Favoritos</span>
            </Link>
            <Link href="/user" className="flex flex-col items-center gap-1 p-2">
              <User className="w-6 h-6 text-teal-400" />
              <span className="text-xs font-medium text-teal-400">Usuário</span>
            </Link>
          </div>
        </nav>
      </div>
    )
  }

  // Se estiver logado
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-4 shadow-lg" role="banner">
        <div className="flex items-center gap-3">
          <User className="w-6 h-6" />
          <h1 className="text-xl font-bold">Minha Conta</h1>
        </div>
      </header>

      <main className="p-4" role="main">
        {/* Profile Card */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-green-100 text-green-700 text-lg font-semibold">
                  {getInitials(userData.name || userData.store_name || userData.owner_name || "U")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {userData.name || userData.store_name || userData.owner_name}
                </h2>
                <p className="text-gray-600">{userData.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div
                    className={`w-2 h-2 rounded-full ${userType === "merchant" ? "bg-blue-500" : "bg-green-500"}`}
                  ></div>
                  <span className="text-sm text-gray-500">{userType === "merchant" ? "Lojista" : "Cliente"}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Menu Options */}
        <div className="space-y-4">
          {/* Opções para Lojistas */}
          {userType === "merchant" && (
            <>
              <Link href="/merchant/dashboard">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Store className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Dashboard</h3>
                        <p className="text-sm text-gray-600">Gerenciar minha loja</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/merchant/analytics">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Settings className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Analytics</h3>
                        <p className="text-sm text-gray-600">Ver estatísticas e métricas</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </>
          )}

          {/* Opções para Clientes */}
          {userType !== "merchant" && (
            <>
              <Link href="/favorites">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                        <Heart className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Meus Favoritos</h3>
                        <p className="text-sm text-gray-600">Lojas que você favoritou</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/search">
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Search className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Buscar Lojas</h3>
                        <p className="text-sm text-gray-600">Encontre o que precisa</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </>
          )}

          {/* Opções Gerais */}
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Configurações</h3>
                  <p className="text-sm text-gray-600">Editar perfil e preferências</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Logout */}
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleLogout}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <LogOut className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Sair</h3>
                  <p className="text-sm text-gray-600">Fazer logout da conta</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2"
        role="navigation"
        aria-label="Navegação principal"
      >
        <div className="flex justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 p-2">
            <Home className="w-6 h-6 text-gray-500" />
            <span className="text-xs text-gray-500">Home</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center gap-1 p-2">
            <Heart className="w-6 h-6 text-gray-500" />
            <span className="text-xs text-gray-500">Favoritos</span>
          </Link>
          <Link href="/user" className="flex flex-col items-center gap-1 p-2">
            <User className="w-6 h-6 text-green-600" />
            <span className="text-xs text-green-600 font-medium">Usuário</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
